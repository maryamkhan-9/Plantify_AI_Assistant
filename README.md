# 🌿 Plantify AI Assistant

An AI-powered plant discovery and care assistant that helps users explore plants, understand their care requirements, and get personalized answers to plant-related questions.

Plantify combines a curated plant knowledge base, semantic search, Retrieval-Augmented Generation (RAG), and a modern React frontend to create an interactive plant care experience.

---

##  Features

###  Plant Library
- Browse a curated collection of plants
- Search plants by common name
- Filter plants by:
  - Indoor / Outdoor
  - Easy / Moderate / Difficult care level
  - Flowering plants
- View detailed plant information

###  Plant Details
Each plant includes information such as:
- Common name
- Scientific name
- Plant family
- Growth cycle
- Watering requirements
- Sunlight requirements
- Indoor / Outdoor suitability
- Care difficulty
- Flowering information
- Drought tolerance
- Pet toxicity
- Plant description

###  AI Plant Assistant
Ask questions about plants and receive AI-powered responses.

Examples:
- "How often should I water my Snake Plant?"
- "Does this plant need direct sunlight?"
- "Is this plant safe for pets?"
- "What are easy indoor plants for beginners?"

The assistant can maintain plant context when accessed directly from a plant's detail page.

###  Retrieval-Augmented Generation (RAG)
Plantify uses a RAG pipeline to provide answers grounded in the curated plant knowledge base.

The pipeline includes:

1. Plant Knowledge Base
2. JSON Data Loading
3. Data Processing
4. Text Chunking
5. Embedding Generation
6. FAISS Vector Database
7. Semantic Retrieval
8. Prompt Construction
9. Gemini AI Response Generation

###  Semantic Search
User questions are converted into vector embeddings and matched against relevant plant information using FAISS similarity search.

###  Modern User Interface
- Responsive React interface
- Modern plant-focused design
- Smooth animations
- Search and filtering
- Interactive plant cards
- Dedicated plant detail pages
- AI chat interface

---

##  System Architecture

```text
                    ┌─────────────────────┐
                    │     React Frontend  │
                    │                     │
                    │  Plant Library      │
                    │  Plant Details      │
                    │  AI Assistant       │
                    └──────────┬──────────┘
                               │
                               │ HTTP Requests
                               ▼
                    ┌─────────────────────┐
                    │    FastAPI Backend  │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                           ▼
       ┌──────────────────┐       ┌──────────────────┐
       │ Plant API Routes │       │  Chat API Route  │
       └────────┬─────────┘       └────────┬─────────┘
                │                          │
                ▼                          ▼
       ┌──────────────────┐       ┌──────────────────┐
       │  Plant JSON Data │       │   RAG Pipeline   │
       └──────────────────┘       └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │ Embedding Model  │
                                  └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │  FAISS Vector DB │
                                  └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │ Relevant Context │
                                  └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │ Prompt Builder   │
                                  └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │   Gemini LLM     │
                                  └────────┬─────────┘
                                           │
                                           ▼
                                  ┌──────────────────┐
                                  │   AI Response    │
                                  └──────────────────┘
```

---

##  Tech Stack

### Frontend
- React
- Vite
- React Router
- Tailwind CSS
- Framer Motion
- Lucide React

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn

### AI / Machine Learning
- Google Gemini API
- Gemini Embeddings (gemini-embedding-001)
- Vector Embeddings
- Retrieval-Augmented Generation (RAG)

### Vector Database
- FAISS

### Data
- Curated plant knowledge base
- JSON-based plant data

### Development Tools
- Git
- GitHub
- VS Code

---

##  Project Structure

```text
Plantify_AI_assistant/
│
├── app/
│   ├── api/
│   │   └── plant_routes.py
│   │
│   ├── chatbot/
│   │   └── chatbot_service.py
│   │
│   ├── chunking/
│   │   └── text_chunker.py
│   │
│   ├── embeddings/
│   │   └── embedding_generator.py
│   │
│   ├── loaders/
│   │   └── json_loader.py
│   │
│   ├── llm/
│   │   └── gemini_service.py
│   │
│   ├── processors/
│   │   └── data_processor.py
│   │
│   ├── prompt/
│   │   └── prompt_builder.py
│   │
│   ├── retriever/
│   │   └── retriever.py
│   │
│   ├── vectorstore/
│   │   └── faiss_store.py
│   │
│   └── ...
├── data/
│   ├── raw/plant_profiles/plants.json   # knowledge base
│   └── processed/                      # prebuilt FAISS index + chunks
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── main.py
├── requirements.txt
├── .gitignore
└── README.md
```

---

##  How It Works

### 1. Knowledge Base
Plantify uses a curated JSON dataset containing plant information and care requirements.

The data is processed into structured documents before being used by the RAG pipeline.

### 2. Text Processing
Plant information is cleaned and transformed into text documents.

The documents are then divided into smaller chunks to improve retrieval accuracy.

### 3. Embeddings
Each text chunk is converted into a numerical vector representation using an embedding model.

### 4. FAISS Vector Store
The generated embeddings are stored in a FAISS vector index.

When a user asks a question, the question is also converted into an embedding.

FAISS searches for the most relevant plant information.

### 5. Prompt Construction
The retrieved plant information is combined with the user's question to create a context-aware prompt.

### 6. Gemini AI
The prompt is sent to the Gemini model, which generates a natural-language response based on the retrieved plant knowledge.

---

##  Getting Started

### Prerequisites

Make sure you have installed:
- Python 3.10+
- Node.js
- npm
- Git

You will also need a Google Gemini API key.

---

> 🚀 **Want to put it online for free?** Follow [DEPLOY.md](DEPLOY.md).

---

## Backend Setup

Clone the repository:

```bash
git clone https://github.com/maryamkhan-9/Plantify_AI_Assistant.git
```

Navigate to the project:

```bash
cd Plantify_AI_Assistant
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key_here
ALLOWED_ORIGINS=http://localhost:5173
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend will run at:

```text
http://127.0.0.1:8000
```

API documentation is available at:

```text
http://127.0.0.1:8000/docs
```

---

##  Frontend Setup

Open a new terminal and navigate to the frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

##  Environment Variables

Never commit your API keys to GitHub.

Create a `.env` file locally:

```env
GEMINI_API_KEY=your_api_key_here
```

Make sure `.env` is included in `.gitignore`.

---

##  API Endpoints

### Health Check
```http
GET /api/health
```

### Get All Plants
```http
GET /api/plants/
```

### Get Plant by ID
```http
GET /api/plants/{plant_id}
```

### AI Chat
```http
POST /api/chat
```

Example request:

```json
{
  "question": "How often should I water it?",
  "plant": "Snake Plant"
}
```

---

##  Example User Flow

```text
User opens Plantify
        ↓
Explores Plant Library
        ↓
Searches for Snake Plant
        ↓
Opens Plant Details
        ↓
Clicks "Ask Plantify AI"
        ↓
Plant context is passed to AI Assistant
        ↓
User asks:
"How often should I water it?"
        ↓
RAG retrieves relevant plant information
        ↓
Gemini generates an answer
```

---

##  Future Improvements

- 📍 Location-based recommendations for Karachi
- 🌤️ Weather and environmental condition integration
- 💧 Personalized watering schedules
- 🔔 Plant care reminders
- 🖼️ AI plant identification from images
- 📱 Mobile application
- 🔐 User authentication and personalized plant collections
- ☁️ Cloud deployment
- 🎙️ Voice-enabled AI plant assistant

---

##  Project Status

**Current Status: Active Development**

Plantify currently includes:

- ✅ React frontend
- ✅ FastAPI backend
- ✅ Curated plant knowledge base
- ✅ Plant Library
- ✅ Plant search
- ✅ Plant filtering
- ✅ Plant detail pages
- ✅ AI Plant Assistant
- ✅ RAG pipeline
- ✅ FAISS vector search
- ✅ Embedding-based retrieval
- ✅ Plant-aware AI conversations

---

## Author

**Maryam Afzal**

Computer Science Student | AI/ML Developer | Software Developer

GitHub: [(https://github.com/maryamkhan-9)]

---

##  Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub!
