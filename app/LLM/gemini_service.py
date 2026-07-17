import logging
from google import genai
from app.config import GEMINI_API_KEY

logger = logging.getLogger(__name__)


class GeminiService:

    def __init__(
            self,
            model: str = "gemini-2.5-flash"
    ):
        self.client = genai.Client(api_key=GEMINI_API_KEY)
        self.model = model

    def generate_response(
            self,
            prompt: str
    ) -> str:

        # generate a response from ai

        try:

            logger.info("Generating response from Gemini...")

            response = self.client.model.generate_content(
                model=self.model,
                content=prompt
            )
