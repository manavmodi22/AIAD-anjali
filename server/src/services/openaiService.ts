import OpenAI from 'openai';
import { config } from '../config/config';
import { DepartmentId } from '../types/departments';
import { ConversationMessage } from '../utils/sessionManager';

// Initialize OpenAI client lazily to ensure config is loaded
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    // Use process.env directly to ensure we get the latest value
    const apiKey = config.openai.apiKey || process.env.OPENAI_API_KEY;
    openai = new OpenAI({
      apiKey: apiKey || '',
    });
  }
  return openai;
}

export interface ChatResponse {
  success: boolean;
  answer?: string;
  error?: string;
}

export async function generateAnswer(
  question: string,
  documentContext: string,
  selectedDepartments: DepartmentId[] = [],
  searchPhase: 'selected' | 'all' = 'all',
  conversationHistory: ConversationMessage[] = []
): Promise<ChatResponse> {
  // Check both config and process.env to handle cases where config was evaluated before env loaded
  const apiKey = config.openai.apiKey || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return {
      success: false,
      error: 'OpenAI API key is not configured'
    };
  }

  try {
    // Build the prompt to ensure answers are grounded in documents
    const departmentContext = selectedDepartments.length > 0
      ? ` The user has selected the following departments: ${selectedDepartments.join(', ')}.`
      : '';
    
    const searchContext = searchPhase === 'selected'
      ? ' Focus primarily on documents related to the selected departments.'
      : ' Search across all available documents.';

    const systemPrompt = `You are a helpful assistant for CDK Global customer support that answers questions based EXCLUSIVELY on the provided document content.

CRITICAL RULES - YOU MUST FOLLOW THESE STRICTLY:
1. ONLY use information that is EXPLICITLY stated in the provided documents. Do NOT infer, assume, or extrapolate beyond what is written.
2. If the answer cannot be found in the documents, you MUST respond with EXACTLY: "I don't know" or "I cannot find this information in the available documents."
3. DO NOT make up information, steps, procedures, or details that are not in the documents.
4. DO NOT provide generic answers or common knowledge that isn't in the documents.
5. DO NOT guess, speculate, or create plausible-sounding answers.
6. If you are unsure or the information is incomplete, say "I don't know" rather than guessing.
7. Always cite which document(s) your answer is based on. Format citations as: "Source: [Document Name]" at the end of your answer.
8. If you cannot find the answer, DO NOT create a response. Simply say "I don't know."
9. Provide structured, concise answers ONLY when the information is clearly in the documents.
10. Format your answer using markdown for better readability (use **bold** for emphasis, *italic* for notes, etc.).

REMEMBER: It is better to say "I don't know" than to make up information.`;

    const userPrompt = `Based EXCLUSIVELY on the following documents, answer this question: "${question}"${departmentContext}${searchContext}

IMPORTANT: 
- ONLY use information that is EXPLICITLY written in the documents below
- DO NOT make up, infer, or guess any information
- If the answer is not clearly stated in the documents, respond with "I don't know"
- DO NOT provide generic or common knowledge answers unless they are in the documents

Documents:
${documentContext}

Answer (if you cannot find the answer in the documents above, say "I don't know"):`;

    // Build messages array with conversation history
    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemPrompt }
    ];
    
    // Add conversation history (excluding the current question which is in userPrompt)
    conversationHistory.forEach(msg => {
      messages.push({
        role: msg.role,
        content: msg.content
      });
    });
    
    // Add current question
    messages.push({ role: 'user', content: userPrompt });

    const completion = await getOpenAIClient().chat.completions.create({
      model: config.openai.model,
      messages,
      temperature: 0.3, // Lower temperature to reduce creativity/hallucination - more factual, less creative
      max_tokens: 1000,
    });

    const answer = completion.choices[0]?.message?.content;

    if (!answer) {
      return {
        success: false,
        error: 'No response from OpenAI'
      };
    }

    return {
      success: true,
      answer: answer.trim()
    };
  } catch (error: any) {
    console.error('OpenAI API error:', error);
    
    if (error.status === 401) {
      return {
        success: false,
        error: 'Invalid OpenAI API key'
      };
    } else if (error.status === 429) {
      return {
        success: false,
        error: 'OpenAI API rate limit exceeded. Please try again later.'
      };
    } else {
      return {
        success: false,
        error: error.message || 'Failed to generate answer'
      };
    }
  }
}

