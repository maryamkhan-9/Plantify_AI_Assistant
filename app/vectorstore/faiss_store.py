import logging
from typing import List

import faiss
import numpy as np

from app.models.chunk import Chunk


logger = logging.getLogger(__name__)


class FAISSVectorStore:

   # Stores and searches chunk embeddings using FAISS.

    def __init__(self):
        self.index = None

        self.chunks: List[Chunk] = []

    def build_index(self, chunks: List[Chunk]) -> None:

       # Build a FAISS index from chunk embeddings.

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

        # for large data can move to IVF or HNSW
        self.index = faiss.IndexFlatL2(dimension)

        self.index.add(embeddings)

        self.chunks = chunks

        logger.info(
            f"Indexed {len(chunks)} chunks successfully."
        )
