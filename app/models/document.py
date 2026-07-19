from dataclasses import dataclass, field
from typing import Any


@dataclass
class Document:
    id: str
    text: str
    source: str
    category: str
    metadata: dict[str, Any] = field(default_factory=dict)
