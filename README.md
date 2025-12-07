# Document Chat Assistant

A web-based chat interface that allows users to upload documents (PDF and Word) and ask natural-language questions about their content. The assistant provides contextual answers grounded in the uploaded documents using OpenAI's Developer API.

## Features

- 📄 Upload multiple PDF and Word documents
- 💬 Ask natural-language questions about document content
- 🤖 Get AI-powered, contextually relevant answers
- 🔒 Session-based storage (no persistent data)
- 📱 Responsive design for desktop and tablet

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Document Processing**: pdf-parse, mammoth
- **AI**: OpenAI API

## Setup

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install:all
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your OpenAI API key.

### Running the Application

Start both client and server in development mode:
```bash
npm run dev
```

Or run them separately:
```bash
# Terminal 1 - Backend
npm run dev:server

# Terminal 2 - Frontend
npm run dev:client
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Usage

1. Upload one or more PDF or Word documents using the upload interface
2. Wait for documents to be processed
3. Ask questions about the document content in natural language
4. Receive contextual answers based on the uploaded documents

## Project Structure

```
.
├── client/          # React frontend application
├── server/          # Express backend API
└── tasks/           # PRD and task documentation
```

## License

MIT

