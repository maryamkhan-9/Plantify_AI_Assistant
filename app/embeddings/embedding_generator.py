import logging
from typing import List

from sentence_transformers import SentenceTransformer

from app.models.chunk import Chunk


logger = logging.getLogger(__name__)


class EmbeddingGenerator:
    """
    Generates vector embeddings using Sentence Transformers.
    """

    def __init__(
        self,
        model_name: str = "BAAI/bge-small-en-v1.5"
    ):
        logger.info(f"Loading embedding model: {model_name}")

        self.model = SentenceTransformer(model_name)

        logger.info("Embedding model loaded successfully.")

    def generate(
        self,
        chunks: List[Chunk]
    ) -> List[Chunk]:
        """
        Generate embeddings for document chunks.
        """

        if not chunks:
            logger.warning("No chunks received for embedding.")
            return []

        logger.info(
            f"Generating embeddings for {len(chunks)} chunks..."
        )

        texts = [
            chunk.text
            for chunk in chunks
        ]

        embeddings = self.model.encode(
            texts,
            batch_size=32,
            show_progress_bar=True,
            convert_to_numpy=True,
            normalize_embeddings=True
        )

        for chunk, embedding in zip(chunks, embeddings):
            chunk.embedding = embedding.tolist()

        logger.info("Embeddings generated successfully.")

        return chunks

    def generate_query_embedding(
        self,
        query: str
    ) -> List[float]:
        """
        Generate an embedding for a user query.
        """

        logger.info("Generating query embedding...")

        embedding = self.model.encode(
            query,
            normalize_embeddings=True
        )

        return embedding.tolist()
