# Plantify AI Assistant 🌱

Plantify AI Assistant is an AI-powered plant care chatbot that helps users discover suitable plants and get plant care guidance through natural language conversations.

The project uses a Retrieval-Augmented Generation (RAG) architecture that combines a curated plant knowledge base with a Large Language Model (LLM) to provide relevant, context-based responses.

---

## Features

- 🌿 Plant recommendations based on user requirements
- 💬 Natural language plant care conversations
- 🔎 Semantic search using plant knowledge embeddings
- 📚 Retrieval-Augmented Generation (RAG) pipeline
- 🌱 Plant care information including:
  - Light requirements
  - Watering needs
  - Care difficulty
  - Indoor/outdoor suitability
  - Pet safety information
- ⚡ Fast similarity search using FAISS vector database
- 🔄 Modular backend architecture for future improvements

---

## How It Works

Plantify AI follows a RAG-based workflow:

```
User Question
      ↓
Query Embedding Generation
      ↓
FAISS Similarity Search
      ↓
Relevant Plant Information Retrieval
      ↓
Prompt Construction
      ↓
Gemini LLM Response Generation
      ↓
Final Answer
```

Instead of sending every query directly to the language model, Plantify first retrieves relevant information from the plant knowledge base and uses it as context for generating responses.

---

## Tech Stack

### Backend
- Python
- FastAPI
- Google Gemini API

### AI / Machine Learning
- Retrieval-Augmented Generation (RAG)
- Text Embeddings
- FAISS Vector Search
- Semantic Similarity Search

### Data Processing
- JSON-based plant knowledge base
- Custom text processing pipeline
- Document chunking system

---

## Project Structure

```
Plantify_AI_assistant/

│
├── app/
│   ├── chatbot/
│   │   └── chatbot_service.py
│   │
│   ├── embeddings/
│   │   └── embedding_generator.py
│   │
│   ├── loaders/
│   │   └── json_loader.py
│   │
│   ├── processors/
│   │   └── data_processor.py
│   │
│   ├── retriever/
│   │   └── retriever.py
│   │
│   ├── vectorstore/
│   │   └── faiss_store.py
│   │
│   └── prompt/
│       └── prompt_builder.py
│
├── data/
│   └── raw/
│       └── plant_profiles/
│
├── main.py
├── build_curated_dataset.py
├── test_models.py
└── README.md
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/Plantify_AI_assistant.git

cd Plantify_AI_assistant
```

### 2. Create Virtual Environment

```bash
python -m venv .venv
```

Activate:

**Windows**

```bash
.venv\Scripts\activate
```

**Linux/Mac**

```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Environment Setup

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
```

---

## Build Knowledge Index

Before running the assistant, generate embeddings and create the FAISS index:

```bash
python build_curated_dataset.py
```

---

## Run Application

Start the FastAPI server:

```bash
python main.py
```

---

## Example Queries

Users can ask questions such as:

- What flowering plants can I grow indoors?
- Which plants are suitable for a sunny balcony?
- Why are my plant leaves turning yellow?
- What plants can grow in Karachi's climate?
- How do I take care of an African Violet?

---

## Current Status

✅ RAG pipeline implemented  
✅ Plant knowledge base integrated  
✅ Embedding generation completed  
✅ FAISS retrieval system working  
✅ Gemini-based response generation implemented  

---

## Future Improvements

- React frontend interface
- Location-based plant recommendations
- Weather-aware suggestions
- Expanded plant knowledge base
- Plant disease detection
- User plant tracking system

---

## Author

**Maryam Afzal**