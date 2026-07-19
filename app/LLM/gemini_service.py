import logging

from google import genai
from google.genai import types

from app.config import GEMINI_API_KEY, GEMINI_MODEL, GEMINI_TEMPERATURE

logger = logging.getLogger(__name__)


class GeminiService:
    def __init__(self, model: str = GEMINI_MODEL, temperature: float = GEMINI_TEMPERATURE):
        self.client = genai.Client(api_key=GEMINI_API_KEY)
        self.model = model
        self.temperature = temperature

    def generate_response(self, prompt: str) -> str:
        try:
            logger.info("Generating response from Gemini...")
            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt,
                config=types.GenerateContentConfig(temperature=self.temperature),
            )
            logger.info("Response generated successfully.")
            return response.text
        except Exception as e:
            logger.error(f"Gemini response generation failed: {e}")
            raise
