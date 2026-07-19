import json
import logging
import time

import requests

from app.config import (
    PERENUAL_API_KEY,
    PERENUAL_BASE_URL,
    PERENUAL_TOTAL_PAGES,
    PLANTS_FILE,
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class DataCollector:

    # Downloads plant data from the Perenual APIand stores it locally as JSON.

    def __init__(self):
        self.api_key = PERENUAL_API_KEY
        self.base_url = f"{PERENUAL_BASE_URL}/species-list"

    def data_exists(self) -> bool:
        if not PLANTS_FILE.exists():
            return False

        if PLANTS_FILE.stat().st_size == 0:
            return False

        try:
            with open(PLANTS_FILE, "r", encoding="utf-8") as file:
                data = json.load(file)

            return "data" in data and len(data["data"]) > 0

        except Exception:
            return False

    def fetch_page(self, page: int) -> dict:

        # Fetch a single page of plant data.

        params = {
            "key": self.api_key,
            "page": page
        }

        try:
            response = requests.get(
                self.base_url,
                params=params,
                timeout=30
            )

            response.raise_for_status()

            logger.info(f"Fetched page {page}")

            return response.json()

        except requests.exceptions.RequestException as e:
            logger.error(f"Failed to fetch page {page}: {e}")
            raise

    def collect_species(self, total_pages: int = PERENUAL_TOTAL_PAGES) -> dict:

        # Download multiple pages of plant data.

        all_plants = []

        logger.info("Starting plant data collection...")

        for page in range(1, total_pages + 1):

            page_data = self.fetch_page(page)

            plants = page_data.get("data", [])

            if not plants:
                logger.warning(f"No plant data found on page {page}.")
                break

            all_plants.extend(plants)

            logger.info(
                f"Collected {len(all_plants)} plants so far."
            )

            # Respect API rate limits
            time.sleep(0.5)

        logger.info(
            f"Finished collecting {len(all_plants)} plants."
        )

        return {
            "data": all_plants
        }

    def save_json(self, data: dict) -> None:

        # Save the downloaded dataset.

        PLANTS_FILE.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        with open(
            PLANTS_FILE,
            "w",
            encoding="utf-8"
        ) as file:
            json.dump(
                data,
                file,
                indent=4,
                ensure_ascii=False
            )

        logger.info(f"Dataset saved to {PLANTS_FILE}")

    def load_json(self) -> dict:

        # Load the local dataset.

        with open(
            PLANTS_FILE,
            "r",
            encoding="utf-8"
        ) as file:
            return json.load(file)


def main():

    collector = DataCollector()

    if collector.data_exists():

        logger.info("Loading existing dataset...")

        data = collector.load_json()

    else:

        logger.info("Downloading plant dataset...")

        data = collector.collect_species()

        collector.save_json(data)

    logger.info(
        f"Dataset contains {len(data['data'])} plants."
    )


if __name__ == "__main__":
    main()
