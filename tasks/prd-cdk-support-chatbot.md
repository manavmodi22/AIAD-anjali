# Product Requirements Document: CDK Global Customer Support Chatbot

## Introduction/Overview

This feature transforms the document chat assistant into a customer support chatbot for CDK Global customers. The chatbot provides first-line support by answering questions based on department-specific reference documents. It features an Intercom/ChatGPT-style modern UI, intelligent department-based document search, structured answer presentation with source citations, and a support ticket escalation flow when answers cannot be found in the knowledge base.

**Goal:** Create a lovable, modern chatbot interface that helps CDK Global customers get immediate answers to their questions by intelligently searching department-tagged reference documents, with seamless escalation to human support when needed.

## Goals

1. Provide an Intercom/ChatGPT-style modern, lovable chatbot UI for CDK Global customers
2. Enable customers to select one or more departments to focus their questions (Executive Overview, Daily Operational Control, Variable Ops, Service, Custom reports)
3. Implement intelligent document search that prioritizes selected department documents, then expands to other documents if needed
4. Generate structured, concise answers with source citations from reference documents
5. Handle "I don't know" scenarios gracefully with support ticket escalation
6. Enable support ticket submission via email to anjali.sinha@cdk.com
7. Maintain full conversation context within a session for follow-up questions
8. Remove chat history persistence (not needed for this use case)

## User Stories

1. **As a CDK Global customer**, I want to see a modern, friendly chatbot interface so that I feel comfortable asking questions and getting help quickly.

2. **As a CDK Global customer**, I want to select one or more departments (Executive Overview, Daily Operational Control, Variable Ops, Service, Custom reports) so that the chatbot can focus on the most relevant documentation for my question.

3. **As a CDK Global customer**, I want to ask questions without selecting departments first so that I can get immediate help, with the option to refine my search later.

4. **As a CDK Global customer**, I want the chatbot to search selected department documents first, then expand to other documents if needed, so that I get the most relevant answers quickly.

5. **As a CDK Global customer**, I want to see structured, concise answers with clear source citations so that I know which documents the information comes from and can verify it.

6. **As a CDK Global customer**, I want the chatbot to admit when it doesn't know the answer based on available documents, so that I don't receive incorrect information.

7. **As a CDK Global customer**, I want to easily log a support ticket when the chatbot can't answer my question, so that I can get help from a human support agent.

8. **As a CDK Global customer**, I want to ask follow-up questions in the same conversation so that I can have a natural dialogue about my issue.

9. **As a support administrator**, I want to tag documents to multiple departments so that relevant information is accessible across different department contexts.

10. **As a support administrator**, I want to upload and manage reference documents for each department so that the knowledge base stays up-to-date.

## Functional Requirements

### UI/UX Design

1. The system must provide a modern, Intercom/ChatGPT-style chatbot interface with a clean, lovable design.
2. The system must display the chatbot in a floating chat widget or full-page interface (similar to ChatGPT or Intercom).
3. The system must remove chat history persistence - conversations should not be saved or displayed in a history panel.
4. The system must provide smooth animations and transitions for a polished user experience.
5. The system must be fully responsive and work on desktop, tablet, and mobile devices.

### Department Selection

6. The system must display department selection cards with checkboxes for the following options:
   - Executive Overview
   - Daily Operational Control
   - Variable Ops
   - Service
   - Custom reports
7. The system must allow users to select one or more departments using checkboxes.
8. The system must allow users to deselect departments at any time.
9. The system must make department selection optional - users can ask questions without selecting departments.
10. The system must visually indicate which departments are currently selected.
11. The system must allow users to change department selections during the conversation.

### Document Management and Tagging

12. The system must support tagging documents to one or more departments.
13. The system must allow administrators to upload reference documents and assign them to departments.
14. The system must support pre-loaded base documents that are automatically available.
15. The system must support custom documents that can be added dynamically.
16. The system must store document-to-department mappings in a searchable format.
17. The system must allow a single document to be tagged to multiple departments.

### Intelligent Document Search

18. The system must prioritize searching documents tagged to selected departments when departments are selected.
19. The system must expand the search to all documents if no answer is found in selected department documents.
20. The system must search all documents if no departments are selected.
21. The system must maintain search context across the conversation (remember selected departments for follow-up questions).

### Answer Generation and Presentation

22. The system must use OpenAI API to generate answers based on document content.
23. The system must process ChatGPT responses into structured, concise, well-formatted answers.
24. The system must display answers in a visually appealing, easy-to-read format (proper formatting, spacing, lists, etc.).
25. The system must include source citations showing which document(s) the answer is based on.
26. The system must format source citations clearly (e.g., "Source: Executive Overview Guide - Section 3.2").
27. The system must handle multi-document answers and cite all relevant sources.
28. The system must ensure answers are grounded in actual document content (not generic responses).

### "I Don't Know" Handling

29. The system must detect when the answer cannot be found in available documents.
30. The system must display a clear "I don't know" message when answers cannot be found.
31. The system must ask the user: "Would you like me to help log a support ticket?" with Yes/No buttons.
32. The system must only show the support ticket form if the user clicks "Yes".
33. The system must not generate or "bluff" answers when information is not available in documents.

### Support Ticket Flow

34. The system must display a support ticket form when the user chooses to log a ticket.
35. The support ticket form must collect the following information:
   - Name (required)
   - Email (required)
   - Question (pre-filled with the unanswered question)
   - Selected Departments (pre-filled with currently selected departments)
36. The system must validate that Name and Email are provided before submission.
37. The system must send an email to anjali.sinha@cdk.com with ticket details when the form is submitted.
38. The system must include the following information in the email:
   - Customer Name
   - Customer Email
   - Question/Issue
   - Selected Departments
   - Timestamp
   - Session ID (for reference)
39. The system must show a confirmation message after successful ticket submission.
40. The system must handle email sending errors gracefully and show appropriate error messages.

### Conversation Context

41. The system must maintain full conversation context within a session.
42. The system must remember previous questions and answers in the current session.
43. The system must allow users to ask follow-up questions that reference previous answers.
44. The system must remember selected departments throughout the session.
45. The system must clear conversation context when the user starts a new session (page refresh).

### Error Handling

46. The system must handle OpenAI API errors gracefully (rate limits, API key issues, network errors).
47. The system must display user-friendly error messages for all failure scenarios.
48. The system must handle document processing errors (corrupted files, unsupported formats).
49. The system must handle email sending failures with clear error messages.

## Non-Goals (Out of Scope)

1. **Chat History:** No persistent chat history across sessions (per user requirement).
2. **User Authentication:** No login, registration, or user accounts required.
3. **Document Editing:** Users cannot edit or modify reference documents.
4. **Real-time Collaboration:** No multi-user sessions or real-time collaboration features.
5. **Document Sharing:** Users cannot share documents with other users.
6. **Advanced Analytics:** No detailed analytics dashboard (basic metrics only if needed).
7. **Multi-language Support:** Initial version focuses on English only.
8. **Voice Input:** No voice-to-text or speech recognition features.
9. **File Attachments in Chat:** Users cannot attach files in the chat interface (only support ticket form if needed).
10. **Ticket Status Tracking:** No ticket tracking or status updates (emails are sent, but no tracking system).

## Design Considerations

### UI/UX Style

1. **Chatbot Interface:**
   - Modern, clean design inspired by ChatGPT and Intercom
   - Floating chat widget or full-page interface
   - Smooth animations and micro-interactions
   - Professional yet friendly color scheme
   - Clear typography hierarchy
   - Generous white space

2. **Department Selection Cards:**
   - Card-based layout with checkboxes
   - Visual icons or colors for each department
   - Hover states and selection indicators
   - Responsive grid layout (adjusts for mobile)

3. **Message Bubbles:**
   - Distinct styling for user messages vs. bot messages
   - User messages: Right-aligned, colored background
   - Bot messages: Left-aligned, light background
   - Source citations styled differently (smaller, italic, with link styling)

4. **Answer Formatting:**
   - Structured layout with clear sections
   - Bullet points or numbered lists where appropriate
   - Proper spacing and readability
   - Highlight important information
   - Source citations clearly separated and styled

5. **Support Ticket Form:**
   - Modal or inline form
   - Clean, simple form design
   - Clear labels and validation messages
   - Loading states during submission

### Responsive Design

6. **Mobile:**
   - Full-screen chat interface on mobile
   - Department cards stack vertically
   - Touch-friendly button sizes
   - Optimized for small screens

7. **Tablet:**
   - Adaptive layout between mobile and desktop
   - Department cards in 2-column grid

8. **Desktop:**
   - Optimal use of screen space
   - Department cards in 3-4 column grid
   - Comfortable reading width for answers

## Technical Considerations

1. **Document Tagging System:**
   - Database or data structure to store document-to-department mappings
   - Support for many-to-many relationships (documents ↔ departments)
   - Efficient querying for department-filtered document search

2. **Intelligent Search Logic:**
   - Two-phase search: selected departments first, then all documents
   - Maintain search context and department selections in session
   - Efficient document filtering and content retrieval

3. **Answer Processing:**
   - Post-process OpenAI responses for better formatting
   - Extract and format source citations
   - Structure answers for better readability
   - Handle markdown or structured text from OpenAI

4. **Email Integration:**
   - Use email service (Nodemailer for Node.js, or similar)
   - Configure SMTP settings for sending emails
   - Template for support ticket emails
   - Handle email delivery errors

5. **Session Management:**
   - Maintain conversation context in memory (server-side)
   - Store selected departments in session
   - Clear session on page refresh (per requirement)

6. **Document Storage:**
   - Store reference documents (file system or cloud storage)
   - Maintain document metadata (name, department tags, upload date)
   - Support document versioning if needed

7. **OpenAI Integration:**
   - Enhanced prompts to ensure "I don't know" responses when appropriate
   - Context window management for multiple documents
   - Proper error handling for API failures

## Success Metrics

1. **User Experience:**
   - Users can successfully select departments and ask questions
   - Answers are provided within 10 seconds for 95% of queries
   - Users receive structured, well-formatted answers with sources
   - Support ticket form submission success rate > 95%

2. **Answer Quality:**
   - 90%+ of answers are relevant and helpful based on user feedback
   - "I don't know" responses are accurate (not false negatives)
   - Source citations are correct and helpful
   - Answers are concise and well-structured

3. **Support Efficiency:**
   - Reduction in direct support tickets (customers find answers in chatbot)
   - Support tickets logged through chatbot are properly formatted and actionable
   - Email delivery success rate > 98%

4. **Adoption:**
   - Positive user feedback on UI/UX design
   - Users find the department selection helpful
   - Conversation flow feels natural and intuitive

## Open Questions

1. **Document Upload Interface:** Should there be an admin interface for uploading and tagging documents, or will documents be uploaded via a separate process?

2. **Email Configuration:** What SMTP server should be used for sending support ticket emails? (Gmail, SendGrid, AWS SES, etc.)

3. **Answer Formatting:** Should answers support rich formatting (tables, code blocks, images) or keep it simple (text, lists, basic formatting)?

4. **Department Icons:** Should each department have a specific icon or color scheme for visual identification?

5. **Session Duration:** How long should a session remain active? (affects conversation context retention)

6. **Multiple Document Sources:** When an answer comes from multiple documents, how should sources be displayed? (comma-separated, expandable list, etc.)

7. **Pre-loaded Documents:** How will initial reference documents be provided? (uploaded manually, provided as files, etc.)

8. **Custom Documents:** Should users be able to upload their own documents, or only admins can add documents?

