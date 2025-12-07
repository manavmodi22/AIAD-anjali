import { useState } from 'react';
import { DepartmentId, getDepartmentName } from '../types/departments';
import { submitSupportTicket } from '../services/api';
import './SupportTicketForm.css';

interface SupportTicketFormProps {
  question: string;
  selectedDepartments: DepartmentId[];
  onCancel: () => void;
  onSuccess: () => void;
}

export default function SupportTicketForm({
  question,
  selectedDepartments,
  onCancel,
  onSuccess
}: SupportTicketFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await submitSupportTicket({
        name: name.trim(),
        email: email.trim(),
        question: question.trim(),
        selectedDepartments
      });

      if (response.success) {
        onSuccess();
      } else {
        setError(response.error || 'Failed to submit support ticket');
        setIsSubmitting(false);
      }
    } catch (error: any) {
      setError(error.message || 'Failed to submit support ticket');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="support-ticket-form-container">
      <div className="support-ticket-form">
        <h3>Log Support Ticket</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="ticket-name">Name *</label>
            <input
              id="ticket-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ticket-email">Email *</label>
            <input
              id="ticket-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ticket-question">Question</label>
            <textarea
              id="ticket-question"
              value={question}
              readOnly
              rows={3}
              disabled
            />
          </div>

          {selectedDepartments.length > 0 && (
            <div className="form-group">
              <label>Selected Departments</label>
              <div className="form-departments">
                {selectedDepartments.map(deptId => (
                  <span key={deptId} className="form-department-tag">
                    {getDepartmentName(deptId)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="form-error">
              {error}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="form-button form-button-cancel"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="form-button form-button-submit"
              disabled={isSubmitting || !name.trim() || !email.trim()}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

