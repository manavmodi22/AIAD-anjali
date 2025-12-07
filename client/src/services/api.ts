import { DepartmentId } from '../types/departments';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export type DocumentStatus = 'uploading' | 'processing' | 'ready' | 'error';

export interface Document {
  id: string;
  filename: string;
  size: number;
  uploadedAt: string;
  status?: DocumentStatus;
  error?: string;
}

export interface UploadResponse {
  success: boolean;
  document?: Document;
  sessionId?: string;
  error?: string;
}

export interface ChatResponse {
  success: boolean;
  answer?: string;
  error?: string;
  isUnknown?: boolean; // Indicates "I don't know" response
}

// Legacy functions removed - use the new functions below that support departmentIds

export async function sendQuestion(
  question: string,
  sessionId: string,
  selectedDepartments?: string[]
): Promise<ChatResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question,
        sessionId,
        selectedDepartments: selectedDepartments || [],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const text = await response.text();
    if (!text) {
      return {
        success: false,
        error: 'Empty response from server'
      };
    }

    const data = JSON.parse(text);
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to send question'
    };
  }
}

export interface SupportTicketRequest {
  name: string;
  email: string;
  question: string;
  selectedDepartments: string[];
}

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  question: string;
  selectedDepartments: string[];
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface SupportTicketResponse {
  success: boolean;
  ticket?: SupportTicket;
  error?: string;
  message?: string;
}

export interface SupportTicketListResponse {
  success: boolean;
  tickets?: SupportTicket[];
  error?: string;
}

export interface DocumentUploadRequest {
  file: File;
  departmentIds: DepartmentId[];
}

export interface DocumentUploadResponse {
  success: boolean;
  document?: {
    id: string;
    filename: string;
    size: number;
    uploadedAt: string;
    departmentIds: DepartmentId[];
  };
  error?: string;
}

export interface DocumentListResponse {
  success: boolean;
  documents?: Array<{
    id: string;
    filename: string;
    size: number;
    uploadedAt: string;
    departmentIds: DepartmentId[];
  }>;
  error?: string;
}

export interface DocumentUpdateResponse {
  success: boolean;
  document?: {
    id: string;
    filename: string;
    size: number;
    uploadedAt: string;
    departmentIds: DepartmentId[];
  };
  error?: string;
}

export interface DocumentDeleteResponse {
  success: boolean;
  error?: string;
  message?: string;
}

export async function uploadDocument(
  file: File,
  departmentIds: DepartmentId[] = []
): Promise<DocumentUploadResponse> {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('departmentIds', JSON.stringify(departmentIds));

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to upload document'
    };
  }
}

export async function getAllDocuments(): Promise<DocumentListResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/upload/documents`, {
      method: 'GET',
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to fetch documents'
    };
  }
}

export async function updateDocumentTags(
  documentId: string,
  departmentIds: DepartmentId[]
): Promise<DocumentUpdateResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/upload/documents/${documentId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ departmentIds }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to update document tags'
    };
  }
}

export async function deleteDocument(documentId: string): Promise<DocumentDeleteResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/upload/${documentId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to delete document'
    };
  }
}

export async function submitSupportTicket(
  ticket: SupportTicketRequest
): Promise<SupportTicketResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/support`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ticket),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const text = await response.text();
    if (!text) {
      return {
        success: false,
        error: 'Empty response from server'
      };
    }

    const data = JSON.parse(text);
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to submit support ticket'
    };
  }
}

export async function getAllTickets(): Promise<SupportTicketListResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/support`, {
      method: 'GET',
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to fetch tickets'
    };
  }
}

export async function updateTicketStatus(
  ticketId: string,
  status: 'open' | 'in-progress' | 'resolved' | 'closed'
): Promise<SupportTicketResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/support/${ticketId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to update ticket'
    };
  }
}

export async function deleteTicket(ticketId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/support/${ticketId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorMessage = `Server error: ${response.status}`;
      try {
        const errorJson = JSON.parse(errorText);
        errorMessage = errorJson.error || errorMessage;
      } catch {
        errorMessage = errorText || errorMessage;
      }
      return {
        success: false,
        error: errorMessage
      };
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    return {
      success: false,
      error: error.message || 'Failed to delete ticket'
    };
  }
}

