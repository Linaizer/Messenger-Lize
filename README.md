# Lize 💬

A fullstack real-time messenger with an integrated AI assistant (chat, streaming, and RAG). Built to practice modern fullstack development — from REST APIs, WebSockets, and LLM integration on the backend to Feature-Sliced Design on the frontend.

---

## Tech Stack

### Backend
- **Node.js + Fastify** — fast and lightweight HTTP server
- **TypeScript** — static typing
- **PostgreSQL + pgvector** — relational database with vector search
- **Prisma** — ORM for database access
- **JWT** — authentication via Bearer tokens
- **WebSockets** (`@fastify/websocket`) — real-time messaging
- **Groq API** — LLM inference (Llama) for the AI assistant
- **@xenova/transformers** — local text embeddings for RAG

### Frontend
- **React + TypeScript** — UI library
- **Vite** — fast dev server and bundler
- **Tailwind CSS v4** — utility-first styling
- **React Router** — client-side routing
- **Axios** — HTTP client
- **Lucide React** — icons

### Tools
- **Postman / Thunder Client** — API testing
- **Prisma Studio** — database GUI
- **Docker** — PostgreSQL (pgvector) container
- **dotenv** — environment variables

---

## Architecture

### Backend
Layered architecture:

Route → Controller → Service → Prisma

### Frontend
Follows **Feature-Sliced Design (FSD)**:

src/
  app/        — providers, router, styles
  pages/      — login, main, settings
  widgets/    — chat-list, chat-window, slidebar
  features/   — auth-by-login, auth-by-registration, search-user, ai-chat, rag
  entities/   — chat, message, user
  shared/     — api, config, lib, ui

---

## Features

### Messenger
- Register and log in with JWT authentication
- Protected routes — redirects to login if not authenticated
- Create private chats by searching users
- Real-time messaging via WebSockets
- Messages saved to PostgreSQL
- Delete chats with full database cleanup
- User profile display in settings
- Dark / Light theme toggle
- Lazy loading for all pages
- Responsive design — desktop grid + mobile bottom bar

### AI Assistant
- **Streaming chat** — LLM responses stream token-by-token over Server-Sent Events (SSE) for a live typing effect
- **Conversation context** — the assistant remembers previous messages in the dialog
- **RAG (Retrieval-Augmented Generation)** — load your own text into a knowledge base; it's chunked, embedded locally, and stored in PostgreSQL with pgvector. Questions are answered using semantic vector search over your data, so the model responds from your knowledge instead of guessing.

---

## Getting Started

### Prerequisites
- Node.js 18+
- Docker (for PostgreSQL with pgvector)

### Database
```bash
# Start PostgreSQL with pgvector
docker compose up -d

# Enable the vector extension (once)
docker exec -it lize-back-end-postgres-1 psql -U admin -d lize_db -c "CREATE EXTENSION IF NOT EXISTS vector;"
```

### Backend
```bash
cd Lize-Back-end
npm install
cp .env.example .env
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd Lize-Front-end
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file in the backend root:
DATABASE_URL=postgresql://admin:password@localhost:5432/lize_db
JWT_SECRET=your_secret_key
GROQ_API_KEY=your_groq_api_key

`.env` is listed in `.gitignore` — do not commit it.

---

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login, returns JWT |
| GET | `/api/users/me` | Get current user profile |
| GET | `/api/users?search=` | Search users by name |
| GET | `/api/chats` | Get all user chats |
| POST | `/api/chats` | Create a new chat |
| DELETE | `/api/chats/:id` | Delete a chat |
| GET | `/api/chats/:chatId/messages` | Get chat messages |
| POST | `/api/ai` | AI assistant — streaming chat (SSE) |
| POST | `/rag/add` | Add text to the RAG knowledge base |
| POST | `/rag/ask` | Ask a question answered via RAG |
| WS | `/chat/ws/chat/:chatId?token=` | WebSocket connection |

---

## Contact
- 📧 [ponomar.kolya10@gmail.com](mailto:ponomar.kolya10@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/mykola-ponomar-81717a32b/)
