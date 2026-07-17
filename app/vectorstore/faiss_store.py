import logging
from typing import List

import faiss
import numpy as np

from app.models.chunk import Chunk


logger = logging.getLogger(__name__)


class FAISSVectorStore:
    """
    Stores and searches chunk embeddings using FAISS.
    """

    def __init__(self):
        self.index = None
        self.chunks: List[Chunk] = []

    def build_index(self, chunks: List[Chunk]) -> None:
        """
        Build a FAISS index from chunk embeddings.
        """

        if not chunks:
            raise ValueError("No chunks provided.")

        embeddings = []

        for chunk in chunks:
            if chunk.embedding is None:
                raise ValueError(
                    f"Chunk {chunk.id} has no embedding."
                )

            embeddings.append(chunk.embedding)

        embeddings = np.array(
            embeddings,
            dtype=np.float32
        )

        dimension = embeddings.shape[1]

        # For large datasets, we can later switch to IVF or HNSW
        self.index = faiss.IndexFlatL2(dimension)

        self.index.add(embeddings)

        self.chunks = chunks

        logger.info(
            f"Indexed {len(chunks)} chunks successfully."
        )

        # Implement semantic search with FAISS

    def search(
        self,
        query_embedding: List[float],
        top_k: int = 5
    ) -> List[Chunk]:
        """
        Search for the most similar chunks.
        """

        if self.index is None:
            raise ValueError("FAISS index has not been built.")

        # Prevent requesting more chunks than available
        top_k = min(top_k, len(self.chunks))

        query_vector = np.array(
            [query_embedding],
            dtype=np.float32
        )

        _, indices = self.index.search(
            query_vector,
            top_k
        )

        results: List[Chunk] = []

        for index in indices[0]:
            if index == -1:
                continue

            results.append(self.chunks[index])

        logger.info(
            f"Retrieved {len(results)} of {top_k} requested chunks."
        )

        return results
