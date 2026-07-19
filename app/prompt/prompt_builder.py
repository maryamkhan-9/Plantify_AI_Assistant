from typing import List

from app.models.chunk import Chunk


class PromptBuilder:
    # Builds prompts for Gemini using retrieved context.
    def __init__(self, assistant_name: str = "Plantify AI Assistant"):
        self.assistant_name = assistant_name

    def build(self, query: str, chunks: List[Chunk]) -> str:
        context = "\n\n".join(chunk.text for chunk in chunks)

        prompt = f"""You are {self.assistant_name}, an expert in plants, gardening, and plant care.

Use the context below as your primary source of information. If the context
doesn't fully answer the question but contains relevant, related information,
use it to give the most helpful answer you reasonably can, and briefly note
if you're extrapolating. Only say you don't know if the context is genuinely
unrelated to the question. Never invent specific facts (like exact watering
schedules) that contradict the context.

--------------------
Context:
{context}
--------------------
User Question:
{query}
--------------------
Answer:
"""
        return prompt.strip()
