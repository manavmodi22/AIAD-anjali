import React, { useState, useRef, useEffect } from 'react';
import { DepartmentId, DEPARTMENTS } from '../types/departments';
import { uploadDocument, getAllDocuments, updateDocumentTags, deleteDocument } from '../services/api';
import './DocumentManager.css';

interface Document {
  id: string;
  filename: string;
  size: number;
  uploadedAt: string;
  departmentIds: DepartmentId[];
}

export default function DocumentManager() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useState<DepartmentId[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [editingDepartments, setEditingDepartments] = useState<DepartmentId[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load documents when component mounts
  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getAllDocuments();
      if (response.success && response.documents) {
        setDocuments(response.documents);
      } else {
        setError(response.error || 'Failed to load documents');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load documents');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PDF or Word document');
      return;
    }

    // Validate file size (20MB)
    if (file.size > 20 * 1024 * 1024) {
      setError('File size must be less than 20MB');
      return;
    }

    setIsUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await uploadDocument(file, selectedDepartments);
      if (response.success) {
        setSuccess(`Document "${file.name}" uploaded successfully`);
        setSelectedDepartments([]);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        await loadDocuments();
      } else {
        setError(response.error || 'Failed to upload document');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to upload document');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDepartmentToggle = (departmentId: DepartmentId) => {
    if (selectedDepartments.includes(departmentId)) {
      setSelectedDepartments(selectedDepartments.filter(id => id !== departmentId));
    } else {
      setSelectedDepartments([...selectedDepartments, departmentId]);
    }
  };

  const handleEditDepartments = (doc: Document) => {
    setEditingDocId(doc.id);
    setEditingDepartments([...doc.departmentIds]);
  };

  const handleSaveEdit = async (docId: string) => {
    setError(null);
    try {
      const response = await updateDocumentTags(docId, editingDepartments);
      if (response.success) {
        setSuccess('Document tags updated successfully');
        setEditingDocId(null);
        await loadDocuments();
      } else {
        setError(response.error || 'Failed to update document tags');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update document tags');
    }
  };

  const handleCancelEdit = () => {
    setEditingDocId(null);
    setEditingDepartments([]);
  };

  const handleDelete = async (docId: string) => {
    if (!confirm('Are you sure you want to delete this document?')) {
      return;
    }

    setError(null);
    try {
      const response = await deleteDocument(docId);
      if (response.success) {
        setSuccess('Document deleted successfully');
        await loadDocuments();
      } else {
        setError(response.error || 'Failed to delete document');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete document');
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="document-manager">
      <div className="document-manager-header">
        <h2>Document Management</h2>
        <p>Upload documents and tag them to departments</p>
      </div>

      <div className="document-manager-upload">
        <div className="upload-section">
          <h3>Upload New Document</h3>
          
          <div className="upload-departments">
            <label>Select Departments (Optional):</label>
            <div className="department-checkboxes">
              {DEPARTMENTS.map(dept => (
                <label key={dept.id} className="department-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedDepartments.includes(dept.id)}
                    onChange={() => handleDepartmentToggle(dept.id)}
                  />
                  <span>{dept.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="upload-file-section">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <button
              className="upload-button"
              onClick={handleFileSelect}
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Choose File'}
            </button>
            <span className="upload-hint">PDF or Word documents only (max 20MB)</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <div className="document-manager-list">
        <h3>Uploaded Documents</h3>
        {isLoading ? (
          <div className="loading">Loading documents...</div>
        ) : documents.length === 0 ? (
          <div className="empty-state">No documents uploaded yet</div>
        ) : (
          <div className="documents-table">
            <table>
              <thead>
                <tr>
                  <th>Filename</th>
                  <th>Size</th>
                  <th>Uploaded</th>
                  <th>Departments</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {documents.map(doc => (
                  <tr key={doc.id}>
                    <td>{doc.filename}</td>
                    <td>{formatFileSize(doc.size)}</td>
                    <td>{formatDate(doc.uploadedAt)}</td>
                    <td>
                      {editingDocId === doc.id ? (
                        <div className="edit-departments">
                          {DEPARTMENTS.map(dept => (
                            <label key={dept.id} className="department-checkbox-small">
                              <input
                                type="checkbox"
                                checked={editingDepartments.includes(dept.id)}
                                onChange={() => {
                                  if (editingDepartments.includes(dept.id)) {
                                    setEditingDepartments(editingDepartments.filter(id => id !== dept.id));
                                  } else {
                                    setEditingDepartments([...editingDepartments, dept.id]);
                                  }
                                }}
                              />
                              <span>{dept.name}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div className="department-tags">
                          {doc.departmentIds.length > 0 ? (
                            doc.departmentIds.map(deptId => (
                              <span key={deptId} className="department-tag">
                                {DEPARTMENTS.find(d => d.id === deptId)?.name || deptId}
                              </span>
                            ))
                          ) : (
                            <span className="no-tags">No departments</span>
                          )}
                        </div>
                      )}
                    </td>
                    <td>
                      {editingDocId === doc.id ? (
                        <div className="edit-actions">
                          <button
                            className="btn-save"
                            onClick={() => handleSaveEdit(doc.id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn-cancel"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="actions">
                          <button
                            className="btn-edit"
                            onClick={() => handleEditDepartments(doc)}
                          >
                            Edit Tags
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDelete(doc.id)}
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

