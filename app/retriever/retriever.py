import logging
from typing import List

from app.config import DEFAULT_TOP_K, SIMILARITY_THRESHOLD
from app.embeddings.embedding_generator import EmbeddingGenerator
from app.models.chunk import Chunk
from app.vectorstore.faiss_store import FAISSVectorStore

logger = logging.getLogger(__name__)


class Retriever:
    # Retrieves the most relevant chunks for a user query.
    def __init__(
        self,
        embedding_generator: EmbeddingGenerator,
        vector_store: FAISSVectorStore,
    ):
        self.embedding_generator = embedding_generator
        self.vector_store = vector_store

    def retrieve(
        self,
        query: str,
        top_k: int = DEFAULT_TOP_K,
        similarity_threshold: float = SIMILARITY_THRESHOLD,
    ) -> List[Chunk]:
        logger.info(f"Retrieving chunks for query: {query}")
        query_embedding = self.embedding_generator.generate_query_embedding(query)
        results = self.vector_store.search(
            query_embedding=query_embedding,
            top_k=top_k,
            similarity_threshold=similarity_threshold,
        )
        return results
