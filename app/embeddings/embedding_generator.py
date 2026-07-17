import logging
from typing import List

from google import genai

from app.config import GEMINI_API_KEY
from app.models.chunk import Chunk


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class EmbeddingGenerator:

    # Generates vector embeddings for text chunks using Gemini.

    def __init__(self):
        self.client = genai.Client(api_key=GEMINI_API_KEY)

    def generate(self, chunks: List[Chunk]) -> List[Chunk]:

        # Generate embeddings for a list of chunks.

        if not chunks:
            logger.warning("No chunks received for embedding.")
            return []

        texts = [chunk.text for chunk in chunks]

        try:
            logger.info(f"Generating embeddings for {len(chunks)} chunks...")

            result = self.client.models.embed_content(
                model="gemini-embedding-001",
                contents=texts
            )

            for chunk, embedding in zip(chunks, result.embeddings):
                chunk.embedding = embedding.values

            logger.info("Embeddings generated successfully.")

            return chunks

        except Exception as e:
            logger.error(f"Embedding generation failed: {e}")
            raise
