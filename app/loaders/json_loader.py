from pathlib import Path
import json
from typing import List

from .base_loader import BaseLoader
from app.models.document import Document


def _build_text(plant: dict) -> str:
    """Turn a plant record into a short natural-language paragraph plus
    a clean facts list. Only include fields that are actually populated —
    never dump nulls or raw dicts/URLs into the embedded text."""
    name = plant.get("common_name", "This plant")
    sci = ", ".join(plant.get("scientific_name") or []) or None

    lines = []
    header = f"{name}" + (f" ({sci})" if sci else "")
    lines.append(header)

    facts = []
    if plant.get("family"):
        facts.append(f"Family: {plant['family']}")
    if plant.get("cycle"):
        facts.append(f"Cycle: {plant['cycle']}")
    if plant.get("watering"):
        facts.append(f"Watering needs: {plant['watering']}")
    if plant.get("sunlight"):
        facts.append(f"Sunlight: {', '.join(plant['sunlight'])}")
    if "indoor" in plant:
        facts.append(f"Indoor suitable: {'Yes' if plant['indoor'] else 'No'}")
    if plant.get("care_level"):
        facts.append(f"Care level: {plant['care_level']}")
    if "flowers" in plant:
        facts.append(f"Flowering plant: {'Yes' if plant['flowers'] else 'No'}")
    if plant.get("flowering_season"):
        facts.append(f"Flowering season: {plant['flowering_season']}")
    if "drought_tolerant" in plant:
        facts.append(
            f"Drought tolerant: {'Yes' if plant['drought_tolerant'] else 'No'}")
    if "poisonous_to_pets" in plant:
        facts.append(
            f"Toxic to pets: {'Yes' if plant['poisonous_to_pets'] else 'No'}")
    if plant.get("edible"):
        facts.append("Edible: Yes")

    if facts:
        lines.append(" | ".join(facts))

    if plant.get("description"):
        lines.append(plant["description"])

    return "\n".join(lines)


class JSONLoader(BaseLoader):
    """Loads plant data from a JSON file and converts it into
    a list of standardized Document objects — one document per plant,
    written as clean natural-language text."""

    def __init__(self, file_path: Path):
        self.file_path = file_path

    def load(self) -> List[Document]:
        with open(self.file_path, "r", encoding="utf-8") as file:
            data = json.load(file)

        documents: List[Document] = []
        for plant in data.get("data", []):
            text = _build_text(plant)
            if not text.strip():
                continue

            document = Document(
                id=str(plant.get("id", "")),
                text=text,
                source="Curated plant care data",
                category="plant",
                metadata={"common_name": plant.get("common_name", "")},
            )
            documents.append(document)

        return documents
