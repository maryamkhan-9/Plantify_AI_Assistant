from typing import List

from app.models.chunk import Chunk


class PromptBuilder:

    # Builds prompts for Gemini using retrieved context.

    def __init__(
        self,
        assistant_name: str = "Plantify AI Assistant"
    ):
        self.assistant_name = assistant_name

    def build(
        self,
        query: str,
        chunks: List[Chunk]
    ) -> str:

        context = "\n\n".join(
            chunk.text
            for chunk in chunks
        )

        prompt = f"""
You are {self.assistant_name}.

You are an expert in plants, gardening, fertilizers, soil, climate, and plant care.

Answer the user's question using only the provided context.

If the context does not contain enough information, clearly state that you don't know rather than guessing.

Provide clear, concise, and accurate answers.

Do not invent or assume facts that are not present in the context.

-------------------------
Context:

{context}

-------------------------
User Question:

{query}

-------------------------
Answer:
"""

        return prompt.strip()
