import express, { Request, Response } from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { validateFileType, validateFileSize } from '../utils/fileValidation';
import { createDocument } from '../services/documentService';
import {
  createSession,
  removeDocumentFromSession
} from '../utils/sessionManager';
import { validateDepartmentIds, DepartmentId } from '../types/departments';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20MB
  },
});

// Helper to get or create session ID
function getSessionId(req: Request): string {
  let sessionId = req.headers['x-session-id'] as string;
  if (!sessionId) {
    sessionId = createSession();
  }
  return sessionId;
}

router.post('/', upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded'
      });
    }

    const { originalname, mimetype, buffer, size } = req.file;

    // Validate file type
    const typeValidation = validateFileType(originalname, mimetype);
    if (!typeValidation.valid) {
      return res.status(400).json({
        success: false,
        error: typeValidation.error
      });
    }

    // Validate file size
    const sizeValidation = validateFileSize(size);
    if (!sizeValidation.valid) {
      return res.status(400).json({
        success: false,
        error: sizeValidation.error
      });
    }

    // Get or create session
    const sessionId = getSessionId(req);

    // Parse department IDs from request body (FormData sends as string)
    let departmentIds: DepartmentId[] = [];
    if (req.body.departmentIds) {
      try {
        const deptArray = typeof req.body.departmentIds === 'string' 
          ? JSON.parse(req.body.departmentIds) 
          : req.body.departmentIds;
        departmentIds = validateDepartmentIds(Array.isArray(deptArray) ? deptArray : []);
      } catch (e) {
        // Invalid department IDs format, continue with empty array
        departmentIds = [];
      }
    }

    // Create document with department tags
    const result = await createDocument(buffer, originalname, mimetype, sessionId, departmentIds);

    if (!result.success || !result.document) {
      return res.status(400).json({
        success: false,
        error: result.error || 'Failed to process document'
      });
    }

    res.json({
      success: true,
      document: {
        id: result.document.id,
        filename: result.document.filename,
        size: result.document.size,
        uploadedAt: result.document.uploadedAt
      },
      sessionId
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to upload document'
    });
  }
});

router.delete('/:documentId', async (req: Request, res: Response) => {
  try {
    const { documentId } = req.params;
    const { deleteDocument } = require('../services/documentService');
    
    // Delete document (sessionId is optional for admin deletion)
    const sessionId = req.headers['x-session-id'] as string;
    const result = deleteDocument(documentId, sessionId || '');

    if (!result.success) {
      return res.status(404).json({
        success: false,
        error: result.error || 'Document not found'
      });
    }

    res.json({
      success: true,
      message: 'Document removed'
    });
  } catch (error: any) {
    console.error('Delete document error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to remove document'
    });
  }
});

// Get all documents with their department tags
router.get('/documents', async (req: Request, res: Response) => {
  try {
    const { getAllDocuments } = require('../services/documentService');
    const documents = getAllDocuments();
    
    res.json({
      success: true,
      documents: documents.map((doc: any) => ({
        id: doc.id,
        filename: doc.filename,
        size: doc.size,
        uploadedAt: doc.uploadedAt.toISOString ? doc.uploadedAt.toISOString() : doc.uploadedAt,
        departmentIds: doc.departmentIds || []
      }))
    });
  } catch (error: any) {
    console.error('Get documents error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to get documents'
    });
  }
});

// Update document department tags
router.patch('/documents/:documentId', async (req: Request, res: Response) => {
  try {
    const { documentId } = req.params;
    const { departmentIds } = req.body;

    if (!Array.isArray(departmentIds)) {
      return res.status(400).json({
        success: false,
        error: 'departmentIds must be an array'
      });
    }

    const validatedIds = validateDepartmentIds(departmentIds);
    const { updateDocumentDepartmentTags } = require('../services/documentService');
    const result = updateDocumentDepartmentTags(documentId, validatedIds);

    if (!result.success) {
      return res.status(404).json({
        success: false,
        error: result.error || 'Document not found'
      });
    }

    // Get the updated document to return
    const { getDocumentMetadata } = require('../utils/documentManager');
    const doc = getDocumentMetadata(documentId);
    
    if (doc) {
      res.json({
        success: true,
        document: {
          id: doc.id,
          filename: doc.filename,
          size: doc.size,
          uploadedAt: doc.uploadedAt?.toISOString ? doc.uploadedAt.toISOString() : (doc.uploadedAt || new Date().toISOString()),
          departmentIds: doc.departmentIds || []
        }
      });
    } else {
      res.json({
        success: true,
        message: 'Document departments updated'
      });
    }
  } catch (error: any) {
    console.error('Update document departments error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update document departments'
    });
  }
});

export default router;

