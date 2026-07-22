import logging

from app.llm.gemini_service import GeminiService
from app.prompt.prompt_builder import PromptBuilder
from app.retriever.retriever import Retriever


logger = logging.getLogger(__name__)


class ChatbotService:

   # Coordinates the complete RAG pipeline.

    def __init__(
        self,
        retriever: Retriever,
        prompt_builder: PromptBuilder,
        llm: GeminiService
    ):
        self.retriever = retriever
        self.prompt_builder = prompt_builder
        self.llm = llm

    def ask(
        self,
        question: str,
        plant: str | None = None,
        top_k: int = 5
    ) -> str:

        if not question.strip():
            raise ValueError("Question cannot be empty.")

        if plant:
            question = f"Regarding the plant {plant}: {question}"

        logger.info(f"Processing question: {question}")

        chunks = self.retriever.retrieve(
            query=question,
            top_k=top_k
        )

        if not chunks:

            return "I couldn't find relevant information in my knowledge base."
        prompt = self.prompt_builder.build(
            query=question,
            chunks=chunks
        )

        answer = self.llm.generate_response(prompt)

        logger.info("Response generated successfully.")

        return answer
