import json
import requests
from app.config import (
    PERENUAL_API_KEY,
    PERENUAL_BASE_URL,
    PLANTS_FILE
)

ROOT_DIR =
DATA_DIR =
PLANTS_FILE =


def load_api_key()


pass


def data_exists()


return PLANTS_FILE.exists()


def fetch_plant() -> dict:


url = f"{PERENUAL_BASE_URL}/species-care-guide-list"

params = {
    "key": PERENUAL_API_KEY,
    "page": 1
}

response = requests.get(url, params=params)

response.raise_for_status()

return response.json()


def save_json(data)


PLANTS_FILE.parent.mkdir(parents=True, exist_ok=True)

with open(PLANTS_FILE, "w", encoding="utf-8") as file:
    json.dump(data, file, indent=4)


def load_json():
    with open(PLANTS_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


def main():

    if data_exists():
        print("Loading local plant data...")
        data = load_json()

    else:
        print("Downloading plant data...")
        data = fetch_plants()
        save_json(data)

    print(f"Loaded {len(data['data'])} plants.")


if __name__ == "__main__":
    main()
