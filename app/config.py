from pathlib import Path
import os
from dotenv import load_dotenv

load_dotenv()

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PLANT_DATA_DIR = RAW_DATA_DIR / "plant_profiles"
PLANTS_FILE = PLANT_DATA_DIR / "plants.json"
PROCESSED_DATA_DIR = DATA_DIR / "processed"
INDEX_FILE = PROCESSED_DATA_DIR / "index.faiss"
CHUNKS_FILE = PROCESSED_DATA_DIR / "chunks.pkl"

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
PERENUAL_API_KEY = os.getenv("PERENUAL_API_KEY")
PERENUAL_BASE_URL = "https://perenual.com/api"
PERENUAL_TOTAL_PAGES = 40  # unused while using the curated dataset

# Retrieval tuning
DEFAULT_TOP_K = 5
# cosine similarity (0-1); chunks below this are dropped
SIMILARITY_THRESHOLD = 0.35

# Gemini
GEMINI_MODEL = "gemini-3.1-flash-lite"
GEMINI_TEMPERATURE = 0.2
