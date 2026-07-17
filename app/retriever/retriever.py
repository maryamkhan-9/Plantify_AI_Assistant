import logging
from typing import List

from app.embeddings.embedding_generator import EmbeddingGenerator
from app.models.chunk import Chunk
from app.vectorstore.faiss_store import FAISSVectorStore


logger = logging.getLogger(__name__)


class Retriever:

    # Retrieves the most relevant chunks for a user query.

    def __init__(
        self,
        embedding_generator: EmbeddingGenerator,
        vector_store: FAISSVectorStore
    ):
        self.embedding_generator = embedding_generator
        self.vector_store = vector_store

    def retrieve(
        self,
        query: str,
        top_k: int = 5
    ) -> List[Chunk]:

        # Retrieve the top-k most relevant chunks.

        logger.info(f"Retrieving chunks for query: {query}")

        query_embedding = self.embedding_generator.generate_query_embedding(
            query
        )

        results = self.vector_store.search(
            query_embedding=query_embedding,
            top_k=top_k
        )

        return results
