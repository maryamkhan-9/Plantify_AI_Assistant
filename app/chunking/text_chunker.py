from typing import List

from app.models.document import Document
from app.models.chunk import Chunk


class TextChunker:
    """
    Each plant profile is already a short, self-contained unit of
    information. Splitting it into 150-word sliding windows breaks
    facts apart (e.g. 'Watering' ends up in a different chunk than
    the plant's name). So each Document becomes exactly one Chunk.

    chunk_size/chunk_overlap are kept as constructor args for backward
    compatibility but are unused — one-document-one-chunk is the strategy.
    """

    def __init__(self, chunk_size: int = 150, chunk_overlap: int = 30):
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap

    def split(self, documents: List[Document]) -> List[Chunk]:
        chunks: List[Chunk] = []
        for document in documents:
            chunk = Chunk(
                id=f"{document.id}_chunk_0",
                document_id=document.id,
                text=document.text,
                chunk_index=0,
                metadata=document.metadata,
            )
            chunks.append(chunk)
        return chunks
