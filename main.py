import logging

from app.chatbot.chatbot_service import ChatbotService
from app.chunking.text_chunker import TextChunker
from app.config import (
    PLANTS_FILE,
    INDEX_FILE,
    CHUNKS_FILE,
)
from app.embeddings.embedding_generator import EmbeddingGenerator
from app.llm.gemini_service import GeminiService
from app.loaders.json_loader import JSONLoader
from app.processors.data_processor import DataProcessor
from app.prompt.prompt_builder import PromptBuilder
from app.retriever.retriever import Retriever
from app.vectorstore.faiss_store import FAISSVectorStore


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def build_knowledge_base() -> FAISSVectorStore:
    """
    Build the vector database from the plant dataset.
    """

    logger.info("Building knowledge base...")

    # Load documents
    loader = JSONLoader(PLANTS_FILE)
    documents = loader.load()

    # Process documents
    processor = DataProcessor()
    processed_documents = processor.process(documents)

    # Chunk documents
    chunker = TextChunker()
    chunks = chunker.split(processed_documents)

    # Generate embeddings
    embedding_generator = EmbeddingGenerator()
    embedded_chunks = embedding_generator.generate(chunks)

    # Build FAISS index
    vector_store = FAISSVectorStore()
    vector_store.build_index(embedded_chunks)

    # Save index and chunks
    vector_store.save_index(
        str(INDEX_FILE),
        str(CHUNKS_FILE)
    )

    logger.info("Knowledge base built successfully.")

    return vector_store


def load_or_build_vector_store() -> FAISSVectorStore:
    """
    Load an existing FAISS index or build a new one.
    """

    vector_store = FAISSVectorStore()

    try:
        vector_store.load_index(
            str(INDEX_FILE),
            str(CHUNKS_FILE)
        )

        logger.info("Existing FAISS index loaded.")

    except FileNotFoundError:

        logger.info("No existing index found.")

        vector_store = build_knowledge_base()

    return vector_store


def initialize_chatbot() -> ChatbotService:
    """
    Initialize the complete RAG chatbot.
    """

    logger.info("Initializing chatbot...")

    vector_store = load_or_build_vector_store()

    embedding_generator = EmbeddingGenerator()

    retriever = Retriever(
        embedding_generator=embedding_generator,
        vector_store=vector_store
    )

    prompt_builder = PromptBuilder()

    llm = GeminiService()

    chatbot = ChatbotService(
        retriever=retriever,
        prompt_builder=prompt_builder,
        llm=llm
    )

    logger.info("Chatbot initialized successfully.")

    return chatbot


def chat():
    """
    Interactive chatbot loop.
    """

    chatbot = initialize_chatbot()

    print("\n🌱 Plantify AI Assistant")
    print("Type 'exit' to quit.\n")

    while True:

        question = input("You: ").strip()

        if question.lower() in ("exit", "quit"):
            print("\nPlantify AI: Goodbye! 👋")
            break

        if not question:
            continue

        try:
            answer = chatbot.ask(question)

            print(f"\nPlantify AI: {answer}\n")

        except Exception as e:

            logger.exception("Chatbot error")

            print(f"\nError: {e}\n")


def main():
    chat()


if __name__ == "__main__":
    main()
