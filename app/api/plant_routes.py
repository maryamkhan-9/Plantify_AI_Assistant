import json
from functools import lru_cache
from fastapi import APIRouter, HTTPException

from app.config import PLANTS_FILE

router = APIRouter(
    prefix="/api/plants",
    tags=["Plants"]
)


@lru_cache(maxsize=1)
def load_plants():
    with open(
        PLANTS_FILE,
        "r",
        encoding="utf-8"
    ) as file:
        data = json.load(file)

    # Supports {"data": [...]} format
    if isinstance(data, dict):
        return data.get("data", [])

    # Supports direct [...]
    return data


@router.get("/")
def get_plants():
    plants = load_plants()

    return {
        "count": len(plants),
        "plants": plants
    }


@router.get("/{plant_id}")
def get_plant(plant_id: int):

    plants = load_plants()

    plant = next(
        (
            item
            for item in plants
            if item.get("id") == plant_id
        ),
        None
    )

    if not plant:
        raise HTTPException(
            status_code=404,
            detail="Plant not found"
        )

    return plant
