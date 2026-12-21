import logging
import time
from typing import List

import numpy as np
from google import genai
from google.genai import errors, types

from app.config import GEMINI_API_KEY, settings
from app.llm.gemini_service import LLMUnavailableError
from app.models.chunk import Chunk


logger = logging.getLogger(__name__)

RETRYABLE = {429, 500, 503, 504}
BATCH_SIZE = 20


class EmbeddingGenerator:
    """
    Generates vector embeddings using the Gemini embedding API.
    """

    def __init__(self, model_name: str | None = None):
        self.model_name = model_name or settings.embedding_model
        self.dimensions = settings.embedding_dimensions
        self.client = genai.Client(api_key=GEMINI_API_KEY)

        logger.info(
            f"Using embedding model {self.model_name} "
            f"({self.dimensions} dimensions)"
        )

    def _embed(self, texts: List[str], max_retries: int = 5) -> np.ndarray:
        last_error = None

        for attempt in range(max_retries):
            try:
                response = self.client.models.embed_content(
                    model=self.model_name,
                    contents=texts,
                    config=types.EmbedContentConfig(
                        output_dimensionality=self.dimensions
                    ),
                )

                vectors = np.array(
                    [e.values for e in response.embeddings],
                    dtype=np.float32,
                )

                # Normalize so inner product == cosine similarity
                norms = np.linalg.norm(vectors, axis=1, keepdims=True)
                return vectors / np.clip(norms, 1e-12, None)

            except errors.APIError as e:
                last_error = e

                if e.code not in RETRYABLE:
                    raise

                # Rate limit: wait long enough for the per-minute quota to reset
                wait = 65 if e.code == 429 else 2 ** attempt

                logger.warning(
                    f"Embedding request failed ({e.code}), "
                    f"retrying in {wait}s"
                )
                time.sleep(wait)

        raise LLMUnavailableError(
            "Embedding service unavailable"
        ) from last_error

    def generate(self, chunks: List[Chunk]) -> List[Chunk]:
        """
        Generate embeddings for document chunks.
        """

        if not chunks:
            logger.warning("No chunks received for embedding.")
            return []

        logger.info(f"Generating embeddings for {len(chunks)} chunks...")

        for start in range(0, len(chunks), BATCH_SIZE):
            batch = chunks[start:start + BATCH_SIZE]
            vectors = self._embed([c.text for c in batch])

            for chunk, vector in zip(batch, vectors):
                chunk.embedding = vector.tolist()

            logger.info(
                f"Embedded {min(start + BATCH_SIZE, len(chunks))}"
                f"/{len(chunks)} chunks"
            )

            time.sleep(0.5)

        logger.info("Embeddings generated successfully.")

        return chunks

    def generate_query_embedding(self, query: str) -> List[float]:
        """
        Generate an embedding for a user query.
        """

        logger.info("Generating query embedding...")

        return self._embed([query])[0].tolist()
