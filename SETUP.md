# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory with:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3001
   NODE_ENV=development
   MAX_FILE_SIZE_MB=20
   MAX_TOTAL_SIZE_MB=50
   OPENAI_MODEL=gpt-3.5-turbo
   CLIENT_URL=http://localhost:5173
   ```

3. **Start the development servers:**
   ```bash
   npm run dev
   ```
   
   This will start:
   - Backend server on http://localhost:3001
   - Frontend app on http://localhost:5173

## Manual Setup

If you prefer to set up each part separately:

### Backend Setup
```bash
cd server
npm install
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Getting Your OpenAI API Key

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and add it to your `.env` file

## Testing the Application

1. Open http://localhost:5173 in your browser
2. Upload a PDF or Word document
3. Wait for it to process
4. Ask a question about the document content
5. Receive AI-powered answers!

## Troubleshooting

### Port already in use
- Change the PORT in `.env` for the backend
- Change the port in `vite.config.ts` for the frontend

### OpenAI API errors
- Verify your API key is correct
- Check your OpenAI account has credits
- Ensure the API key has proper permissions

### Document processing fails
- Ensure the file is a valid PDF or Word document
- Check file size is under 20MB
- Try a different document to rule out corruption

