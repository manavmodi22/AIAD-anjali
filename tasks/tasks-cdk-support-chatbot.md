# Task List: CDK Global Customer Support Chatbot

## Relevant Files

### Frontend (Client)
- `client/src/App.tsx` - Main app component, will be redesigned for chatbot interface
- `client/src/components/ChatInterface.tsx` - Chat interface component, needs redesign for Intercom/ChatGPT style
- `client/src/components/MessageBubble.tsx` - Message bubble component, needs update for structured answers with citations
- `client/src/components/DepartmentSelector.tsx` - **NEW** - Department selection cards component
- `client/src/components/SupportTicketForm.tsx` - **NEW** - Support ticket form component
- `client/src/components/ChatInterface.css` - Chat interface styles, needs complete redesign
- `client/src/components/DepartmentSelector.css` - **NEW** - Styles for department selection cards
- `client/src/components/SupportTicketForm.css` - **NEW** - Styles for support ticket form
- `client/src/styles/App.css` - Main app styles, needs update for new layout
- `client/src/services/api.ts` - API service, needs updates for department selection and support tickets
- `client/src/types/departments.ts` - **NEW** - TypeScript types for departments
- `client/src/utils/answerFormatter.ts` - **NEW** - Utility to format and structure answers with citations

### Backend (Server)
- `server/src/routes/chat.ts` - Chat route handler, needs updates for intelligent search and "I don't know" detection
- `server/src/routes/support.ts` - **NEW** - Support ticket route handler
- `server/src/services/openaiService.ts` - OpenAI service, needs updates for better prompts and answer processing
- `server/src/services/documentService.ts` - **NEW** - Document management and tagging service
- `server/src/services/emailService.ts` - **NEW** - Email service for sending support tickets
- `server/src/utils/sessionManager.ts` - Session manager, needs updates for department selection storage
- `server/src/utils/documentManager.ts` - **NEW** - Document-to-department mapping manager
- `server/src/types/departments.ts` - **NEW** - Department types and constants
- `server/src/config/email.ts` - **NEW** - Email configuration

### Notes
- Unit tests should be created alongside the code files (e.g., `ChatInterface.test.tsx` for `ChatInterface.tsx`)
- Use `npm test` or `npx jest` to run tests
- The existing document upload functionality will be repurposed for admin document management

## Instructions for Completing Tasks

**IMPORTANT:** As you complete each task, you must check it off in this markdown file by changing `- [ ]` to `- [x]`. This helps track progress and ensures you don't skip any steps.

Example:
- `- [ ] 1.1 Read file` → `- [x] 1.1 Read file` (after completing)

Update the file after completing each sub-task, not just after completing an entire parent task.

## Tasks

- [x] 0.0 Create feature branch
  - [x] 0.1 Create and checkout a new branch for this feature (e.g., `git checkout -b feature/cdk-support-chatbot`)

- [x] 1.0 UI/UX Redesign - Modern Chatbot Interface
  - [x] 1.1 Remove sidebar layout and document upload UI from main App component
  - [x] 1.2 Redesign App.tsx to use full-page chatbot interface (similar to ChatGPT)
  - [x] 1.3 Update ChatInterface component to remove document count dependency
  - [x] 1.4 Redesign ChatInterface CSS for modern, clean Intercom/ChatGPT-style look
  - [x] 1.5 Update message bubble styling (user messages right-aligned with colored background, bot messages left-aligned)
  - [x] 1.6 Add smooth animations and transitions for message appearance
  - [x] 1.7 Implement responsive design for mobile, tablet, and desktop
  - [x] 1.8 Update App.css for new full-page chatbot layout
  - [x] 1.9 Add loading states and typing indicators with smooth animations
  - [x] 1.10 Test responsive design across different screen sizes

- [x] 2.0 Department Selection System
  - [x] 2.1 Create department types file (`client/src/types/departments.ts`) with department constants
  - [x] 2.2 Create DepartmentSelector component with card-based layout
  - [x] 2.3 Implement checkbox functionality for each department card
  - [x] 2.4 Add visual indicators for selected departments (checkmarks, highlighting)
  - [x] 2.5 Style department cards with hover states and selection indicators
  - [x] 2.6 Make department selection optional (users can ask questions without selecting)
  - [x] 2.7 Integrate DepartmentSelector into ChatInterface or App component
  - [x] 2.8 Add responsive grid layout for department cards (3-4 columns desktop, 2 tablet, 1 mobile)
  - [x] 2.9 Update API service to send selected departments with questions
  - [x] 2.10 Update session manager to store selected departments in session

- [x] 3.0 Document Management and Tagging System
  - [x] 3.1 Create backend department types file (`server/src/types/departments.ts`)
  - [x] 3.2 Create documentManager utility to handle document-to-department mappings
  - [x] 3.3 Implement data structure for many-to-many document-department relationships
  - [x] 3.4 Create documentService for document CRUD operations with department tagging
  - [x] 3.5 Create admin upload route that accepts documents and department tags
  - [x] 3.6 Update document upload to support tagging documents to multiple departments
  - [x] 3.7 Implement query functions to get documents by department(s)
  - [x] 3.8 Store document metadata (name, department tags, upload date, content)
  - [x] 3.9 Create API endpoint to list all documents with their department tags
  - [x] 3.10 Create API endpoint to update document department tags
  - [x] 3.11 Test document tagging with multiple departments per document

- [x] 4.0 Intelligent Document Search Logic
  - [x] 4.1 Update chat route to accept selected departments in request
  - [x] 4.2 Implement two-phase search logic: selected departments first, then all documents
  - [x] 4.3 Create function to filter documents by selected departments
  - [x] 4.4 Create function to get document content for selected departments
  - [x] 4.5 Implement fallback to search all documents if no answer found in selected departments
  - [x] 4.6 Update session manager to store and retrieve selected departments per session
  - [x] 4.7 Maintain department selection context across conversation turns
  - [x] 4.8 Update OpenAI service to handle department-filtered document context
  - [x] 4.9 Test search logic with various department combinations
  - [x] 4.10 Test search logic when no departments are selected (search all)

- [x] 5.0 Answer Generation and Presentation Enhancement
  - [x] 5.1 Update OpenAI service prompts to ensure answers are grounded in documents
  - [x] 5.2 Enhance prompts to request structured, concise answers
  - [x] 5.3 Modify OpenAI service to request source citations in responses
  - [x] 5.4 Create answerFormatter utility to process and structure ChatGPT responses
  - [x] 5.5 Implement markdown parsing for structured answers (lists, headings, etc.)
  - [x] 5.6 Extract and format source citations from OpenAI responses
  - [x] 5.7 Update MessageBubble component to display structured answers with proper formatting
  - [x] 5.8 Style source citations (smaller font, italic, distinct styling)
  - [x] 5.9 Handle multi-document answers and display all source citations
  - [x] 5.10 Test answer formatting with various response types (lists, paragraphs, etc.)
  - [x] 5.11 Ensure answers are visually appealing with proper spacing and readability

- [x] 6.0 "I Don't Know" Handling and Support Ticket Flow
  - [x] 6.1 Update OpenAI prompts to explicitly return "I don't know" when answer not in documents
  - [x] 6.2 Implement detection logic for "I don't know" responses from OpenAI
  - [x] 6.3 Create UI component to display "I don't know" message clearly
  - [x] 6.4 Add "Would you like me to help log a support ticket?" prompt with Yes/No buttons
  - [x] 6.5 Create SupportTicketForm component with required fields (Name, Email, Question, Departments)
  - [x] 6.6 Pre-fill support ticket form with unanswered question and selected departments
  - [x] 6.7 Implement form validation (Name and Email required)
  - [x] 6.8 Add conditional rendering to show form only when user clicks "Yes"
  - [x] 6.9 Style support ticket form with clean, simple design
  - [x] 6.10 Add loading states during form submission
  - [x] 6.11 Test "I don't know" flow end-to-end

- [x] 7.0 Email Integration for Support Tickets
  - [x] 7.1 Install nodemailer package for email functionality
  - [x] 7.2 Create email configuration file (`server/src/config/email.ts`)
  - [x] 7.3 Create emailService with function to send support ticket emails
  - [x] 7.4 Create email template for support ticket with all required fields
  - [x] 7.5 Create support ticket route handler (`server/src/routes/support.ts`)
  - [x] 7.6 Implement POST endpoint to receive ticket form data
  - [x] 7.7 Validate ticket form data (name, email, question)
  - [x] 7.8 Format email content with customer name, email, question, departments, timestamp, session ID
  - [x] 7.9 Send email to anjali.sinha@cdk.com using emailService
  - [x] 7.10 Handle email sending errors gracefully with appropriate error messages
  - [x] 7.11 Update frontend API service to call support ticket endpoint
  - [x] 7.12 Show confirmation message after successful ticket submission
  - [x] 7.13 Test email sending with various scenarios (success, failure, invalid data)

- [x] 8.0 Remove Chat History and Update Session Management
  - [x] 8.1 Remove chat history persistence from ChatInterface component (remove sessionStorage usage)
  - [x] 8.2 Remove CHAT_HISTORY_KEY and related sessionStorage code
  - [x] 8.3 Update session manager to store conversation context in memory only (server-side)
  - [x] 8.4 Ensure conversation context is cleared on page refresh (new session)
  - [x] 8.5 Update session manager to store selected departments in session
  - [x] 8.6 Maintain conversation history in session for follow-up questions (server-side only)
  - [x] 8.7 Update chat route to maintain conversation context across requests
  - [x] 8.8 Test that chat history is not persisted across page refreshes
  - [x] 8.9 Test that conversation context works within a session (follow-up questions)
  - [x] 8.10 Test that selected departments persist within a session
