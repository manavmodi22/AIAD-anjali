import { DocumentData } from '../utils/sessionManager';
import { DepartmentId } from '../types/departments';
import {
  addDocumentMetadata,
  getDocumentMetadata,
  getDocumentsByDepartments,
  updateDocumentDepartments,
  removeDocument as removeDocumentFromManager,
  getAllDocumentsMetadata,
  getDocumentDepartments
} from '../utils/documentManager';
import { processDocument } from './documentProcessor';
import { addDocumentToSession, getSessionDocuments, removeDocumentFromSession } from '../utils/sessionManager';

export interface DocumentWithMetadata {
  id: string;
  filename: string;
  size: number;
  uploadedAt: Date;
  departmentIds: DepartmentId[];
}

/**
 * Process and store a document with department tags
 */
export async function createDocument(
  buffer: Buffer,
  filename: string,
  mimetype: string,
  sessionId: string,
  departmentIds: DepartmentId[] = []
): Promise<{ success: boolean; document?: DocumentData; error?: string }> {
  try {
    // Process document content
    const processingResult = await processDocument(buffer, filename, mimetype);
    
    if (!processingResult.success || !processingResult.content) {
      return {
        success: false,
        error: processingResult.error || 'Failed to process document'
      };
    }

    // Create document data
    const document: DocumentData = {
      id: require('uuid').v4(),
      filename,
      content: processingResult.content,
      size: buffer.length,
      uploadedAt: new Date()
    };

    // Add to session
    addDocumentToSession(sessionId, document);

    // Add metadata with department tags and content (for global access)
    addDocumentMetadata(document.id, filename, buffer.length, departmentIds, processingResult.content);

    return {
      success: true,
      document
    };
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to create document'
    };
  }
}

/**
 * Get all documents with their metadata
 */
export function getAllDocuments(): DocumentWithMetadata[] {
  return getAllDocumentsMetadata();
}

/**
 * Get documents by department IDs
 */
export function getDocumentsByDepartmentIds(departmentIds: DepartmentId[]): DocumentWithMetadata[] {
  const documentIds = getDocumentsByDepartments(departmentIds);
  const allMetadata = getAllDocumentsMetadata();
  
  return allMetadata.filter(meta => documentIds.includes(meta.id));
}

/**
 * Update department tags for a document
 */
export function updateDocumentDepartmentTags(
  documentId: string,
  departmentIds: DepartmentId[]
): { success: boolean; error?: string } {
  const updated = updateDocumentDepartments(documentId, departmentIds);
  
  if (!updated) {
    return {
      success: false,
      error: 'Document not found'
    };
  }

  return { success: true };
}

/**
 * Delete a document
 */
export function deleteDocument(documentId: string, sessionId: string): { success: boolean; error?: string } {
  // Remove from session
  const removedFromSession = removeDocumentFromSession(sessionId, documentId);
  
  // Remove from document manager
  const removedFromManager = removeDocumentFromManager(documentId);

  if (!removedFromSession && !removedFromManager) {
    return {
      success: false,
      error: 'Document not found'
    };
  }

  return { success: true };
}

/**
 * Get document content for selected departments
 * This function now uses the global document manager instead of session-specific documents
 */
export function getDocumentContentForDepartments(
  sessionId: string,
  departmentIds: DepartmentId[]
): string {
  // Get documents from global document manager (not session-specific)
  let documents;
  
  if (departmentIds.length === 0) {
    // Return all documents if no departments selected
    documents = getAllDocumentsMetadata();
  } else {
    // Get document IDs for selected departments
    const relevantDocumentIds = getDocumentsByDepartments(departmentIds);
    
    // Get full document metadata for those IDs
    documents = relevantDocumentIds
      .map(id => getDocumentMetadata(id))
      .filter((doc): doc is NonNullable<typeof doc> => doc !== undefined);
  }
  
  if (documents.length === 0) {
    return '';
  }
  
  // Return document content with filenames
  return documents.map((doc) => 
    `--- Document: ${doc.filename} ---\n${doc.content}`
  ).join('\n\n');
}

/**
 * Get document departments
 */
export function getDocumentDepartmentTags(documentId: string): DepartmentId[] {
  return getDocumentDepartments(documentId);
}

