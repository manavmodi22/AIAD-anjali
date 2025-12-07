import express, { Request, Response } from 'express';
import { getDocumentContentForDepartments, getDocumentsByDepartmentIds } from '../services/documentService';
import { generateAnswer } from '../services/openaiService';
import { setSelectedDepartments, getSelectedDepartments, addConversationMessage, getConversationHistory } from '../utils/sessionManager';
import { validateDepartmentIds, DepartmentId } from '../types/departments';

const router = express.Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const { question, sessionId, selectedDepartments } = req.body;

    if (!question || typeof question !== 'string' || question.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Question is required'
      });
    }

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        error: 'Session ID is required'
      });
    }

    // Validate and store selected departments
    let departmentIds: DepartmentId[] = [];
    if (selectedDepartments && Array.isArray(selectedDepartments)) {
      departmentIds = validateDepartmentIds(selectedDepartments);
      setSelectedDepartments(sessionId, departmentIds);
    } else {
      // If not provided, use stored departments from session
      const stored = getSelectedDepartments(sessionId);
      departmentIds = validateDepartmentIds(stored);
    }

    // Two-phase search: selected departments first, then all documents
    let documentContext = getDocumentContentForDepartments(sessionId, departmentIds);
    let searchPhase: 'selected' | 'all' = 'selected';

    // If no documents found in selected departments, search all documents
    if (!documentContext || documentContext.trim().length === 0) {
      documentContext = getDocumentContentForDepartments(sessionId, []);
      searchPhase = 'all';
    }

    if (!documentContext || documentContext.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No documents uploaded. Please upload at least one document first.'
      });
    }

    // Add user question to conversation history
    addConversationMessage(sessionId, 'user', question.trim());
    
    // Get conversation history for context (last 10 messages to avoid token limits)
    const conversationHistory = getConversationHistory(sessionId);
    const recentHistory = conversationHistory.slice(-10);
    
    // Generate answer using OpenAI with department context and conversation history
    const result = await generateAnswer(question.trim(), documentContext, departmentIds, searchPhase, recentHistory);

    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: result.error || 'Failed to generate answer'
      });
    }

    // Check if answer indicates "I don't know" - be more strict
    const answerLower = result.answer?.toLowerCase() || '';
    const isUnknown = answerLower.includes("i don't know") || 
                     answerLower.includes("i cannot find") ||
                     answerLower.includes("not in the available documents") ||
                     answerLower.includes("not found in the documents") ||
                     answerLower.includes("i don't have") ||
                     answerLower.includes("i do not have") ||
                     answerLower.includes("no information available") ||
                     answerLower.includes("information is not available") ||
                     (answerLower.length < 50 && (answerLower.includes("don't know") || answerLower.includes("cannot find")));
    
    // Additional check: if the answer doesn't cite sources and is very detailed, it might be hallucinated
    // If there are no source citations and the answer is long, flag it for review
    const hasSourceCitation = result.answer?.includes("Source:") || result.answer?.includes("Sources:");
    const isLongAnswer = (result.answer?.length || 0) > 200;
    
    // If answer is long, detailed, but has no source citations, it might be made up
    if (isLongAnswer && !hasSourceCitation && !isUnknown) {
      // Check if the answer contains specific steps or procedures that might be hallucinated
      const hasSpecificSteps = answerLower.includes("step") || 
                               answerLower.includes("click on") || 
                               answerLower.includes("select") ||
                               answerLower.includes("follow these");
      
      if (hasSpecificSteps) {
        // This looks like it might be hallucinated - be more cautious
        // We'll still return it but the frontend can handle it
        console.warn('Potential hallucination detected: Long answer with specific steps but no source citations');
      }
    }

    // Add assistant response to conversation history
    if (result.answer) {
      addConversationMessage(sessionId, 'assistant', result.answer);
    }

    res.json({
      success: true,
      answer: result.answer,
      searchPhase, // Indicate which phase was used
      isUnknown // Flag to indicate "I don't know" response
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to process question'
    });
  }
});

export default router;

