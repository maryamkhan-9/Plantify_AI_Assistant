from dataclasses import dataclass, field
from typing import List, Optional


@dataclass
class Chunk:
    id: str
    document_id: str
    text: str
    chunk_index: int
    metadata: dict = field(default_factory=dict)
    embedding: Optional[List[float]] = None
