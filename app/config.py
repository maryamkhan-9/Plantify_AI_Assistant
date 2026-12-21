from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT_DIR = Path(__file__).resolve().parent.parent


class Settings(BaseSettings):
    """Everything that can differ between machines. Read once at startup."""

    model_config = SettingsConfigDict(
        env_file=ROOT_DIR / ".env",
        extra="ignore",
    )

    gemini_api_key: str                      # required: app won't start without it
    perenual_api_key: str = ""
    gemini_model: str = "gemini-3.1-flash-lite"
    gemini_temperature: float = 0.2
    allowed_origins: str = "http://localhost:5173"   # comma-separated
    log_level: str = "INFO"
    gemini_fallback_models: str = "gemini-2.5-flash,gemini-2.5-flash-lite"  # comma-separated

    @property
    def fallback_models(self) -> list[str]:
        return [m.strip() for m in self.gemini_fallback_models.split(",") if m.strip()]

    @property
    def cors_origins(self) -> list[str]:
        return [o.strip() for o in self.allowed_origins.split(",") if o.strip()]

    embedding_model: str = "gemini-embedding-001"
    embedding_dimensions: int = 768


settings = Settings()

# --- Paths (same on every machine, so they stay as constants) ---
DATA_DIR = ROOT_DIR / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PLANT_DATA_DIR = RAW_DATA_DIR / "plant_profiles"
PLANTS_FILE = PLANT_DATA_DIR / "plants.json"
PROCESSED_DATA_DIR = DATA_DIR / "processed"
INDEX_FILE = PROCESSED_DATA_DIR / "index.faiss"
CHUNKS_FILE = PROCESSED_DATA_DIR / "chunks.pkl"

# --- Backwards-compatible names used elsewhere in the app ---
GEMINI_API_KEY = settings.gemini_api_key
PERENUAL_API_KEY = settings.perenual_api_key
PERENUAL_BASE_URL = "https://perenual.com/api"
PERENUAL_TOTAL_PAGES = 40  # unused while using the curated dataset

GEMINI_MODEL = settings.gemini_model
GEMINI_TEMPERATURE = settings.gemini_temperature

# Retrieval tuning
DEFAULT_TOP_K = 5
# cosine similarity (0-1); chunks below this are dropped
SIMILARITY_THRESHOLD = 0.35
