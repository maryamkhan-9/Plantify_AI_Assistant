import logging
import time

from google import genai
from google.genai import types

from app.config import (
    GEMINI_API_KEY,
    GEMINI_MODEL,
    GEMINI_TEMPERATURE,
)

logger = logging.getLogger(__name__)


class GeminiService:

    def __init__(
        self,
        model: str = GEMINI_MODEL,
        temperature: float = GEMINI_TEMPERATURE,
    ):

        self.client = genai.Client(
            api_key=GEMINI_API_KEY
        )

        self.model = model
        self.temperature = temperature

    def generate_response(
        self,
        prompt: str,
        max_retries: int = 3,
    ) -> str:

        for attempt in range(max_retries):

            try:

                logger.info(
                    f"Generating response from Gemini "
                    f"(attempt {attempt + 1}/{max_retries})..."
                )

                response = self.client.models.generate_content(

                    model=self.model,

                    contents=prompt,

                    config=types.GenerateContentConfig(
                        temperature=self.temperature
                    ),
                )

                logger.info(
                    "Response generated successfully."
                )

                return response.text

            except Exception as e:

                logger.error(
                    f"Gemini response generation failed: {e}"
                )

                # Retry temporary Gemini 503 errors

                if (
                    "503" in str(e)
                    or "UNAVAILABLE" in str(e)
                ):

                    if attempt < max_retries - 1:

                        wait_time = 2 ** attempt

                        logger.warning(
                            f"Gemini temporarily unavailable. "
                            f"Retrying in {wait_time} seconds..."
                        )

                        time.sleep(wait_time)

                        continue

                # If error isn't temporary,
                # or all retries failed

                raise
