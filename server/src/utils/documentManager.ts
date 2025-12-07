import { DepartmentId } from '../types/departments';
import { DocumentData } from './sessionManager';

/**
 * Document-to-Department Mapping Manager
 * Handles many-to-many relationships between documents and departments
 */

export interface DocumentMetadata {
  id: string;
  filename: string;
  size: number;
  uploadedAt: Date;
  departmentIds: DepartmentId[];
  content: string; // Store document content for global access
}

// In-memory store for document metadata and department mappings
// In production, consider using a database
const documentMetadata = new Map<string, DocumentMetadata>();
const departmentToDocuments = new Map<DepartmentId, Set<string>>();

/**
 * Initialize department-to-documents mapping if it doesn't exist
 */
function initializeDepartmentMapping(departmentId: DepartmentId): void {
  if (!departmentToDocuments.has(departmentId)) {
    departmentToDocuments.set(departmentId, new Set());
  }
}

/**
 * Add or update document metadata with department tags
 */
export function addDocumentMetadata(
  documentId: string,
  filename: string,
  size: number,
  departmentIds: DepartmentId[] = [],
  content: string = '' // Add content parameter
): void {
  const metadata: DocumentMetadata = {
    id: documentId,
    filename,
    size,
    uploadedAt: new Date(),
    departmentIds: [...departmentIds], // Create a copy
    content
  };

  documentMetadata.set(documentId, metadata);

  // Update department-to-documents mapping
  departmentIds.forEach(deptId => {
    initializeDepartmentMapping(deptId);
    departmentToDocuments.get(deptId)!.add(documentId);
  });
}

/**
 * Get document metadata by ID
 */
export function getDocumentMetadata(documentId: string): DocumentMetadata | undefined {
  return documentMetadata.get(documentId);
}

/**
 * Get all documents tagged to a specific department
 */
export function getDocumentsByDepartment(departmentId: DepartmentId): string[] {
  initializeDepartmentMapping(departmentId);
  return Array.from(departmentToDocuments.get(departmentId)!);
}

/**
 * Get all documents tagged to any of the specified departments
 */
export function getDocumentsByDepartments(departmentIds: DepartmentId[]): string[] {
  if (departmentIds.length === 0) {
    // Return all document IDs if no departments specified
    return Array.from(documentMetadata.keys());
  }

  const documentIdSet = new Set<string>();
  
  departmentIds.forEach(deptId => {
    initializeDepartmentMapping(deptId);
    const docs = departmentToDocuments.get(deptId)!;
    docs.forEach(docId => documentIdSet.add(docId));
  });

  return Array.from(documentIdSet);
}

/**
 * Update department tags for a document
 */
export function updateDocumentDepartments(
  documentId: string,
  departmentIds: DepartmentId[]
): boolean {
  const metadata = documentMetadata.get(documentId);
  if (!metadata) {
    return false;
  }

  // Remove document from old departments
  metadata.departmentIds.forEach(oldDeptId => {
    const docSet = departmentToDocuments.get(oldDeptId);
    if (docSet) {
      docSet.delete(documentId);
    }
  });

  // Add document to new departments
  departmentIds.forEach(deptId => {
    initializeDepartmentMapping(deptId);
    departmentToDocuments.get(deptId)!.add(documentId);
  });

  // Update metadata
  metadata.departmentIds = [...departmentIds];
  documentMetadata.set(documentId, metadata);

  return true;
}

/**
 * Remove a document and its department mappings
 */
export function removeDocument(documentId: string): boolean {
  const metadata = documentMetadata.get(documentId);
  if (!metadata) {
    return false;
  }

  // Remove from all department mappings
  metadata.departmentIds.forEach(deptId => {
    const docSet = departmentToDocuments.get(deptId);
    if (docSet) {
      docSet.delete(documentId);
    }
  });

  // Remove metadata
  documentMetadata.delete(documentId);

  return true;
}

/**
 * Get all documents with their metadata
 */
export function getAllDocumentsMetadata(): DocumentMetadata[] {
  return Array.from(documentMetadata.values());
}

/**
 * Get department IDs for a specific document
 */
export function getDocumentDepartments(documentId: string): DepartmentId[] {
  const metadata = documentMetadata.get(documentId);
  return metadata ? [...metadata.departmentIds] : [];
}

/**
 * Check if a document is tagged to a specific department
 */
export function isDocumentTaggedToDepartment(
  documentId: string,
  departmentId: DepartmentId
): boolean {
  const metadata = documentMetadata.get(documentId);
  return metadata ? metadata.departmentIds.includes(departmentId) : false;
}

