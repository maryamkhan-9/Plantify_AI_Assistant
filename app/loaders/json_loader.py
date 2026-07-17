from pathlib import Path
import json
from typing import List

from .base_loader import BaseLoader
from app.models.document import Document


class JSONLoader(BaseLoader):

    def __init__(self, file_path: Path):
        self.file_path = file_path

    def load(self) -> List[Document]:

        with open(self.file_path, "r", encoding="utf-8") as file:
            data = json.load(file)

        documents: List[Document] = []

        for plant in data.get("data", []):
            lines = []

            for key, value in plant.items():
                if value in (None, "", []):
                    continue

                if isinstance(value, list):
                    value = ", ".join(map(str, value))

            lines.append(
                f"{key.replace('_', ' ').title()}: {value}"
            )

            text = "\n".join(lines)

            document = Document(
                id=str(plant.get("id")),
                text=text,
                source="Perenual API",
                category="plant",
                metadata=plant

            )

            documents.append(document)

        return documents
