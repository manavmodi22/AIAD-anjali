import { v4 as uuidv4 } from 'uuid';

export interface DocumentData {
  id: string;
  filename: string;
  content: string;
  size: number;
  uploadedAt: Date;
}

export interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface SessionInfo {
  documents: Map<string, DocumentData>;
  selectedDepartments: string[];
  conversationHistory: ConversationMessage[]; // Server-side conversation context
  createdAt: Date;
  lastAccessedAt: Date;
}

// In-memory session store
// In production, consider using Redis or similar for scalability
const sessions = new Map<string, SessionInfo>();

export function createSession(): string {
  const sessionId = uuidv4();
  const now = new Date();
  sessions.set(sessionId, {
    documents: new Map(),
    selectedDepartments: [],
    conversationHistory: [],
    createdAt: now,
    lastAccessedAt: now
  });
  return sessionId;
}

export function getSessionDocuments(sessionId: string): DocumentData[] {
  const sessionInfo = sessions.get(sessionId);
  if (!sessionInfo) {
    return [];
  }
  // Update last accessed time
  sessionInfo.lastAccessedAt = new Date();
  return Array.from(sessionInfo.documents.values());
}

export function addDocumentToSession(sessionId: string, document: DocumentData): void {
  let sessionInfo = sessions.get(sessionId);
  if (!sessionInfo) {
    const now = new Date();
    sessionInfo = {
      documents: new Map(),
      selectedDepartments: [],
      conversationHistory: [],
      createdAt: now,
      lastAccessedAt: now
    };
    sessions.set(sessionId, sessionInfo);
  }
  sessionInfo.documents.set(document.id, document);
  sessionInfo.lastAccessedAt = new Date();
}

export function removeDocumentFromSession(sessionId: string, documentId: string): boolean {
  const sessionInfo = sessions.get(sessionId);
  if (!sessionInfo) {
    return false;
  }
  sessionInfo.lastAccessedAt = new Date();
  return sessionInfo.documents.delete(documentId);
}

export function clearSession(sessionId: string): void {
  sessions.delete(sessionId);
}

export function setSelectedDepartments(sessionId: string, departments: string[]): void {
  const sessionInfo = sessions.get(sessionId);
  if (!sessionInfo) {
    // Create session if it doesn't exist
    const now = new Date();
    sessions.set(sessionId, {
      documents: new Map(),
      selectedDepartments: departments,
      conversationHistory: [],
      createdAt: now,
      lastAccessedAt: now
    });
  } else {
    sessionInfo.selectedDepartments = departments;
    sessionInfo.lastAccessedAt = new Date();
  }
}

export function getSelectedDepartments(sessionId: string): string[] {
  const sessionInfo = sessions.get(sessionId);
  if (!sessionInfo) {
    return [];
  }
  sessionInfo.lastAccessedAt = new Date();
  return [...sessionInfo.selectedDepartments]; // Return a copy
}

export function getAllDocumentsContent(sessionId: string): string {
  const documents = getSessionDocuments(sessionId);
  return documents.map(doc => `--- Document: ${doc.filename} ---\n${doc.content}`).join('\n\n');
}

export function addConversationMessage(sessionId: string, role: 'user' | 'assistant', content: string): void {
  const sessionInfo = sessions.get(sessionId);
  if (sessionInfo) {
    sessionInfo.conversationHistory.push({
      role,
      content,
      timestamp: new Date()
    });
    sessionInfo.lastAccessedAt = new Date();
  }
}

export function getConversationHistory(sessionId: string): ConversationMessage[] {
  const sessionInfo = sessions.get(sessionId);
  if (sessionInfo) {
    sessionInfo.lastAccessedAt = new Date();
    return [...sessionInfo.conversationHistory]; // Return a copy
  }
  return [];
}

export function clearConversationHistory(sessionId: string): void {
  const sessionInfo = sessions.get(sessionId);
  if (sessionInfo) {
    sessionInfo.conversationHistory = [];
    sessionInfo.lastAccessedAt = new Date();
  }
}

// Cleanup old sessions (run periodically)
export function cleanupOldSessions(maxAgeMinutes: number = 60): void {
  const now = new Date();
  const maxAgeMs = maxAgeMinutes * 60 * 1000;
  
  const sessionsToDelete: string[] = [];
  
  sessions.forEach((sessionInfo, sessionId) => {
    const age = now.getTime() - sessionInfo.lastAccessedAt.getTime();
    if (age > maxAgeMs) {
      sessionsToDelete.push(sessionId);
    }
  });
  
  sessionsToDelete.forEach(sessionId => {
    sessions.delete(sessionId);
  });
  
  if (sessionsToDelete.length > 0) {
    console.log(`Cleaned up ${sessionsToDelete.length} inactive session(s)`);
  }
}

