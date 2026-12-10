import logging
import time

from google import genai
from google.genai import errors, types

from app.config import (
    GEMINI_API_KEY,
    GEMINI_MODEL,
    GEMINI_TEMPERATURE,
    settings,
)

logger = logging.getLogger(__name__)

RETRYABLE = {429, 500, 503, 504}


class LLMUnavailableError(Exception):
    """Raised when every model has failed."""


class GeminiService:

    def __init__(
        self,
        model: str = GEMINI_MODEL,
        temperature: float = GEMINI_TEMPERATURE,
    ):
        self.client = genai.Client(api_key=GEMINI_API_KEY)
        self.models = [model] + [
            m for m in settings.fallback_models if m != model
        ]
        self.temperature = temperature

    def generate_response(self, prompt: str, max_retries: int = 2) -> str:
        last_error = None

        for model in self.models:
            for attempt in range(max_retries):
                try:
                    logger.info(
                        f"Generating with {model} "
                        f"(attempt {attempt + 1}/{max_retries})"
                    )
                    response = self.client.models.generate_content(
                        model=model,
                        contents=prompt,
                        config=types.GenerateContentConfig(
                            temperature=self.temperature
                        ),
                    )
                    return response.text

                except errors.APIError as e:
                    last_error = e
                    logger.warning(f"{model} failed with {e.code}")

                    if e.code == 404:
                        break  # model not available for this key, try next
                    if e.code not in RETRYABLE:
                        raise  # bad key or bad request: retrying won't help
                    if attempt < max_retries - 1:
                        time.sleep(2 ** attempt)

            logger.warning(f"{model} exhausted, trying next model")

        raise LLMUnavailableError(
            "All Gemini models unavailable") from last_error
