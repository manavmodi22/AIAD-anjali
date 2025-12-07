# Task List: Document-Based Chat Assistant

## Relevant Files

### Frontend Files
- `src/App.tsx` or `src/App.jsx` - Main application component that orchestrates the document upload and chat interface.
- `src/components/DocumentUpload.tsx` or `src/components/DocumentUpload.jsx` - Component for file upload with drag-and-drop functionality.
- `src/components/DocumentList.tsx` or `src/components/DocumentList.jsx` - Component displaying list of uploaded documents with status and remove functionality.
- `src/components/ChatInterface.tsx` or `src/components/ChatInterface.jsx` - Main chat component with message history and input field.
- `src/components/MessageBubble.tsx` or `src/components/MessageBubble.jsx` - Component for displaying individual chat messages (user and assistant).
- `src/hooks/useSessionStorage.ts` or `src/hooks/useSessionStorage.js` - Custom hook for managing session-based document and chat data.
- `src/services/api.ts` or `src/services/api.js` - API client functions for communicating with backend endpoints.
- `src/utils/fileValidation.ts` or `src/utils/fileValidation.js` - Client-side file type and size validation utilities.
- `src/styles/App.css` or `src/styles/App.css` - Main application styles with responsive design.
- `src/components/DocumentUpload.test.tsx` or `src/components/DocumentUpload.test.jsx` - Unit tests for DocumentUpload component.
- `src/components/ChatInterface.test.tsx` or `src/components/ChatInterface.test.jsx` - Unit tests for ChatInterface component.
- `src/services/api.test.ts` or `src/services/api.test.js` - Unit tests for API service functions.

### Backend Files
- `server/index.js` or `server/app.py` - Main server entry point and application setup.
- `server/routes/upload.js` or `server/routes/upload.py` - API route handler for document upload endpoint.
- `server/routes/chat.js` or `server/routes/chat.py` - API route handler for chat/question endpoint.
- `server/services/documentProcessor.js` or `server/services/documentProcessor.py` - Service for extracting text from PDF and Word documents.
- `server/services/openaiService.js` or `server/services/openaiService.py` - Service for OpenAI API integration and answer generation.
- `server/utils/fileValidation.js` or `server/utils/fileValidation.py` - Server-side file validation utilities (type, size).
- `server/utils/sessionManager.js` or `server/utils/sessionManager.py` - Session management utilities for storing document content in memory.
- `server/middleware/errorHandler.js` or `server/middleware/errorHandler.py` - Error handling middleware for graceful error responses.
- `server/config/config.js` or `server/config/config.py` - Configuration file for environment variables and app settings.
- `server/routes/upload.test.js` or `server/routes/upload.test.py` - Unit tests for upload route.
- `server/services/documentProcessor.test.js` or `server/services/documentProcessor.test.py` - Unit tests for document processing service.
- `server/services/openaiService.test.js` or `server/services/openaiService.test.py` - Unit tests for OpenAI service.

### Configuration Files
- `package.json` or `requirements.txt` - Project dependencies and scripts.
- `.env.example` - Example environment variables file (OpenAI API key, file size limits, etc.).
- `.gitignore` - Git ignore file to exclude node_modules, .env, and other build artifacts.
- `README.md` - Project documentation with setup instructions and usage guide.

### Notes

- Unit tests should typically be placed alongside the code files they are testing (e.g., `DocumentUpload.tsx` and `DocumentUpload.test.tsx` in the same directory).
- Use `npm test` or `pytest` to run tests depending on the technology stack chosen.
- Environment variables should be stored in `.env` file (not committed to version control) and loaded using appropriate libraries (dotenv for Node.js, python-dotenv for Python).

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, you must check it off in this markdown file by changing `- [ ]` to `- [x]`. This helps track progress and ensures you don't skip any steps.

Example:
- `- [ ] 1.1 Read file` → `- [x] 1.1 Read file` (after completing)

Update the file after completing each sub-task, not just after completing an entire parent task.

## Tasks

- [x] 0.0 Create feature branch
  - [x] 0.1 Create and checkout a new branch for this feature (e.g., `git checkout -b feature/document-chat-assistant`)

- [x] 1.0 Project setup and infrastructure
  - [x] 1.1 Initialize project structure (create frontend and backend directories if using separate projects, or monorepo structure)
  - [x] 1.2 Set up frontend project (React/Next.js/Vue or chosen framework) with build tooling
  - [x] 1.3 Set up backend project (Node.js/Express or Python/Flask) with server framework
  - [x] 1.4 Install and configure document processing libraries (PDF: PyPDF2/pdfplumber or pdf-parse, Word: python-docx or mammoth/docx)
  - [x] 1.5 Install OpenAI SDK (openai package for Node.js or Python)
  - [x] 1.6 Create `.env.example` file with required environment variables (OPENAI_API_KEY, MAX_FILE_SIZE, etc.)
  - [x] 1.7 Set up `.gitignore` file to exclude node_modules, .env, build artifacts, and uploaded files
  - [x] 1.8 Create basic project README.md with setup instructions
  - [x] 1.9 Configure CORS on backend to allow frontend requests
  - [x] 1.10 Set up basic error handling middleware on backend

- [x] 2.0 Document upload functionality
  - [x] 2.1 Create frontend DocumentUpload component with file input
  - [x] 2.2 Implement drag-and-drop file upload functionality in DocumentUpload component
  - [x] 2.3 Add visual feedback for drag-and-drop (highlight on drag over)
  - [x] 2.4 Implement client-side file validation (file type: .pdf, .doc, .docx and file size limits)
  - [x] 2.5 Create API service function for uploading files to backend
  - [x] 2.6 Create backend upload endpoint (POST /api/upload) that accepts multipart/form-data
  - [x] 2.7 Implement server-side file validation (verify file type by MIME type and extension, check file size)
  - [x] 2.8 Add error handling for upload failures (file too large, invalid type, network errors)
  - [x] 2.9 Create DocumentList component to display uploaded documents with names and file sizes
  - [x] 2.10 Add upload progress indicator/status for each document
  - [x] 2.11 Implement remove document functionality (remove from UI and session storage)
  - [x] 2.12 Add visual indicators for document processing status (uploading, processing, ready, error)

- [ ] 3.0 Document processing and text extraction
  - [x] 3.1 Create documentProcessor service module for text extraction
  - [x] 3.2 Implement PDF text extraction function using chosen PDF library
  - [x] 3.3 Implement Word document (.docx) text extraction function
  - [x] 3.4 Implement Word document (.doc) text extraction function (if supporting legacy format)
    - **Note**: .doc format intentionally not supported (returns error message suggesting conversion to .docx) - considered complete as per design decision
  - [x] 3.5 Add error handling for corrupted files, password-protected PDFs, and unsupported formats
  - [x] 3.6 Create backend endpoint (POST /api/process) or integrate processing into upload endpoint
    - **Note**: Processing is integrated into the upload endpoint (POST /api/upload)
  - [x] 3.7 Implement asynchronous document processing to avoid blocking requests
  - [x] 3.8 Store extracted text content in session memory (server-side session or in-memory store)
  - [x] 3.9 Return processing status and document ID to frontend after successful extraction
  - [ ] 3.10 Add chunking logic for large documents that exceed context window limits (optional but recommended)
    - **Note**: Not yet implemented - documents are sent as-is to OpenAI
  - [ ] 3.11 Test document processing with various PDF and Word document formats
    - **Note**: Manual testing needed

- [x] 4.0 Chat interface UI
  - [x] 4.1 Create ChatInterface component with message display area and input field
  - [x] 4.2 Create MessageBubble component for displaying individual messages (user and assistant)
  - [x] 4.3 Implement message history display with scrollable container
  - [x] 4.4 Style message bubbles differently for user questions vs assistant responses
  - [x] 4.5 Add timestamp display for each message (optional but recommended)
  - [x] 4.6 Implement chat input field with send button
  - [x] 4.7 Add loading indicator/spinner while waiting for assistant response
  - [x] 4.8 Implement auto-scroll to bottom when new messages are added
  - [x] 4.9 Add empty state message when no documents are uploaded or no chat history exists
  - [x] 4.10 Make chat interface responsive for mobile and tablet devices
  - [x] 4.11 Add visual feedback for disabled state when no documents are uploaded

- [ ] 5.0 OpenAI API integration and answer generation
  - [x] 5.1 Create openaiService module for API communication
  - [x] 5.2 Configure OpenAI client with API key from environment variables
  - [x] 5.3 Implement function to retrieve relevant document content based on user question
  - [x] 5.4 Build context string from all uploaded documents or relevant chunks
  - [x] 5.5 Create function to call OpenAI Chat Completions API with document context and user question
  - [x] 5.6 Implement prompt engineering to ensure answers are grounded in document content
  - [ ] 5.7 Add logic to handle context window limits (truncate or chunk documents if needed)
    - **Note**: Not yet implemented - documents are sent as-is (may fail for very large documents)
  - [x] 5.8 Create backend chat endpoint (POST /api/chat) that accepts user questions
  - [x] 5.9 Implement error handling for OpenAI API errors (rate limits, API key issues, network errors)
  - [x] 5.10 Add user-friendly error messages for different error scenarios
  - [ ] 5.11 Implement streaming response support (optional enhancement for better UX)
    - **Note**: Not implemented - responses are returned all at once
  - [x] 5.12 Add logic to indicate which document(s) the answer is based on (if possible)
    - **Note**: Prompt instructs AI to cite documents, but not explicit structured source indication
  - [ ] 5.13 Test answer generation with various question types and document combinations
    - **Note**: Manual testing needed

- [ ] 6.0 Session management and data persistence
  - [x] 6.1 Create useSessionStorage custom hook (or equivalent) for client-side session data management
  - [x] 6.2 Implement storage of uploaded document metadata in browser sessionStorage
  - [x] 6.3 Implement storage of chat history in browser sessionStorage
  - [x] 6.4 Create server-side session management (in-memory store or session middleware) for document content
  - [x] 6.5 Implement session cleanup on page unload or browser close (client-side)
    - **Note**: sessionStorage automatically clears on tab close (browser behavior)
  - [x] 6.6 Implement session cleanup on server for expired/inactive sessions
  - [x] 6.7 Add logic to restore chat history and document list from sessionStorage on page load
  - [x] 6.8 Ensure document content is not persisted to database or file system
  - [ ] 6.9 Test session persistence and cleanup (verify data is cleared on refresh/close)
    - **Note**: Manual testing needed
  - [ ] 6.10 Add session timeout handling (optional: clear session after inactivity period)
    - **Note**: Not implemented

