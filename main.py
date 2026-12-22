import logging

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

import time
from collections import defaultdict, deque

from fastapi import Request
from pydantic import Field

from app.llm.gemini_service import GeminiService, LLMUnavailableError
from app.api.plant_routes import router as plant_router
from app.chatbot.chatbot_service import ChatbotService
from app.chunking.text_chunker import TextChunker
from app.config import (
    PLANTS_FILE,
    INDEX_FILE,
    CHUNKS_FILE,
    settings,
)
from app.embeddings.embedding_generator import EmbeddingGenerator
from app.loaders.json_loader import JSONLoader
from app.processors.data_processor import DataProcessor
from app.prompt.prompt_builder import PromptBuilder
from app.retriever.retriever import Retriever
from app.vectorstore.faiss_store import FAISSVectorStore
from app.logging_config import setup_logging


setup_logging()

logger = logging.getLogger(__name__)

# --------------------------------------------------
# FastAPI Application
# --------------------------------------------------

app = FastAPI(
    title="Plantify AI Assistant API",
    version="1.0.0",
)
app.include_router(plant_router)


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,   # set ALLOWED_ORIGINS in .env / host
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# Request / Response Models
# --------------------------------------------------

class ChatRequest(BaseModel):
    question: str = Field(max_length=500)
    plant: str | None = Field(default=None, max_length=100)


class ChatResponse(BaseModel):
    answer: str


# --------------------------------------------------
# Rate limiting (protects the free Gemini quota)
# Simple in-memory limiter. On Vercel each warm server instance keeps its own
# count, so this is a soft limit (good enough for a demo).
# --------------------------------------------------

RATE_LIMIT = 10          # requests ...
RATE_WINDOW = 60         # ... per this many seconds, per IP
_hits: dict[str, deque] = defaultdict(deque)


def check_rate_limit(request: Request) -> None:
    # Behind Render/Vercel proxies the real IP is in X-Forwarded-For
    forwarded = request.headers.get("x-forwarded-for", "")
    ip = forwarded.split(",")[0].strip() or (
        request.client.host if request.client else "unknown"
    )
    now = time.monotonic()
    hits = _hits[ip]
    while hits and now - hits[0] > RATE_WINDOW:
        hits.popleft()
    if len(hits) >= RATE_LIMIT:
        raise HTTPException(
            status_code=429,
            detail="Too many questions. Please wait a minute and try again.",
        )
    hits.append(now)


# --------------------------------------------------
# Knowledge Base
# --------------------------------------------------

def build_knowledge_base() -> FAISSVectorStore:

    logger.info("Building knowledge base...")

    loader = JSONLoader(PLANTS_FILE)

    documents = loader.load()

    processor = DataProcessor()

    processed_documents = processor.process(
        documents
    )

    chunker = TextChunker()

    chunks = chunker.split(
        processed_documents
    )

    embedding_generator = EmbeddingGenerator()

    embedded_chunks = embedding_generator.generate(
        chunks
    )

    vector_store = FAISSVectorStore()

    vector_store.build_index(
        embedded_chunks
    )

    vector_store.save_index(
        str(INDEX_FILE),
        str(CHUNKS_FILE)
    )

    logger.info(
        "Knowledge base built successfully."
    )

    return vector_store


def load_or_build_vector_store() -> FAISSVectorStore:

    vector_store = FAISSVectorStore()

    try:

        vector_store.load_index(
            str(INDEX_FILE),
            str(CHUNKS_FILE)
        )

        logger.info(
            "Existing FAISS index loaded."
        )

    except FileNotFoundError:

        logger.info(
            "No existing index found."
        )

        vector_store = build_knowledge_base()

    return vector_store


# --------------------------------------------------
# Chatbot Initialization
# --------------------------------------------------

def initialize_chatbot() -> ChatbotService:

    logger.info(
        "Initializing Plantify AI chatbot..."
    )

    vector_store = load_or_build_vector_store()

    embedding_generator = EmbeddingGenerator()

    retriever = Retriever(
        embedding_generator=embedding_generator,
        vector_store=vector_store,
    )

    prompt_builder = PromptBuilder()

    llm = GeminiService()

    chatbot = ChatbotService(
        retriever=retriever,
        prompt_builder=prompt_builder,
        llm=llm,
    )

    logger.info(
        "Plantify AI chatbot initialized successfully."
    )

    return chatbot


# Initialize chatbot once when API starts

chatbot = initialize_chatbot()


# --------------------------------------------------
# Routes
# --------------------------------------------------

@app.get("/")
def root():

    return {
        "message": "Plantify AI Assistant API is running"
    }


@app.get("/api/health")
def health_check():

    return {
        "status": "healthy",
        "model": settings.gemini_model,
    }


@app.post(
    "/api/chat",
    response_model=ChatResponse,
)
def chat(request: ChatRequest, http_request: Request):

    check_rate_limit(http_request)

    try:

        question = request.question.strip()

        if not question:

            raise HTTPException(
                status_code=400,
                detail="Question cannot be empty.",
            )

        answer = chatbot.ask(
            question=question,
            plant=request.plant
        )

        return ChatResponse(
            answer=answer
        )

    except HTTPException:

        raise

    except LLMUnavailableError:

        logger.error("All Gemini models unavailable.")

        raise HTTPException(
            status_code=503,
            detail="The AI service is busy. Please try again in a moment.",
        )

    except Exception as e:

        logger.exception(
            "Chatbot request failed."
        )

        raise HTTPException(
            status_code=500,
            detail="Failed to generate AI response.",
        ) from e
