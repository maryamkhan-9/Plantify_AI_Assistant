from abc import ABC, abstractmethod
from typing import List

from app.models.document import Document


class BaseLoader(ABC):

    # Abstract base class for all document loaders.

    @abstractmethod
    def load(self) -> List[Document]:
        pass
