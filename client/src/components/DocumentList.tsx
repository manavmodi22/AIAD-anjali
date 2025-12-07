import { Document, DocumentStatus } from '../services/api';
import { formatFileSize } from '../utils/fileValidation';
import './DocumentList.css';

interface DocumentListProps {
  documents: Document[];
  onRemove: (documentId: string) => void;
}

function getStatusIcon(status?: DocumentStatus): string {
  switch (status) {
    case 'uploading':
      return '⏳';
    case 'processing':
      return '⚙️';
    case 'ready':
      return '✅';
    case 'error':
      return '❌';
    default:
      return '📄';
  }
}

function getStatusText(status?: DocumentStatus): string {
  switch (status) {
    case 'uploading':
      return 'Uploading...';
    case 'processing':
      return 'Processing...';
    case 'ready':
      return 'Ready';
    case 'error':
      return 'Error';
    default:
      return '';
  }
}

export default function DocumentList({ documents, onRemove }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className="document-list">
        <h3 className="document-list-title">Documents</h3>
        <div className="document-list-empty">
          <p>No documents uploaded</p>
          <p className="empty-hint">Upload a document to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="document-list">
      <h3 className="document-list-title">Documents ({documents.length})</h3>
      <div className="document-list-items">
        {documents.map((doc) => (
          <div key={doc.id} className={`document-item ${doc.status === 'error' ? 'document-item-error' : ''}`}>
            <div className="document-info">
              <div className="document-icon">
                {getStatusIcon(doc.status)}
              </div>
              <div className="document-details">
                <div className="document-name" title={doc.filename}>
                  {doc.filename}
                </div>
                <div className="document-meta">
                  {doc.status ? (
                    <>
                      <span className={`document-status document-status-${doc.status}`}>
                        {getStatusText(doc.status)}
                      </span>
                      {doc.status !== 'uploading' && doc.status !== 'processing' && (
                        <span className="document-size"> • {formatFileSize(doc.size)}</span>
                      )}
                    </>
                  ) : (
                    formatFileSize(doc.size)
                  )}
                  {doc.error && (
                    <div className="document-error-text" title={doc.error}>
                      {doc.error}
                    </div>
                  )}
                </div>
              </div>
            </div>
            <button
              className="document-remove"
              onClick={() => onRemove(doc.id)}
              title="Remove document"
              disabled={doc.status === 'uploading' || doc.status === 'processing'}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

