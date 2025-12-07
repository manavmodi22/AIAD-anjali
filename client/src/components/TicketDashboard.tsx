import { useState, useEffect } from 'react';
import { SupportTicket, getAllTickets, updateTicketStatus, deleteTicket } from '../services/api';
import { getDepartmentName } from '../types/departments';
import './TicketDashboard.css';

export default function TicketDashboard() {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | SupportTicket['status']>('all');

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getAllTickets();
      if (response.success && response.tickets) {
        setTickets(response.tickets);
      } else {
        setError(response.error || 'Failed to load tickets');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load tickets');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (ticketId: string, newStatus: SupportTicket['status']) => {
    try {
      const response = await updateTicketStatus(ticketId, newStatus);
      if (response.success) {
        await loadTickets(); // Reload tickets
      } else {
        setError(response.error || 'Failed to update ticket status');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update ticket status');
    }
  };

  const handleDelete = async (ticketId: string) => {
    if (!confirm('Are you sure you want to delete this ticket?')) {
      return;
    }

    try {
      const response = await deleteTicket(ticketId);
      if (response.success) {
        await loadTickets(); // Reload tickets
      } else {
        setError(response.error || 'Failed to delete ticket');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete ticket');
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusColor = (status: SupportTicket['status']): string => {
    switch (status) {
      case 'open':
        return '#ef4444'; // red
      case 'in-progress':
        return '#f59e0b'; // amber
      case 'resolved':
        return '#10b981'; // green
      case 'closed':
        return '#6b7280'; // gray
      default:
        return '#6b7280';
    }
  };

  const filteredTickets = filterStatus === 'all' 
    ? tickets 
    : tickets.filter(ticket => ticket.status === filterStatus);

  return (
    <div className="ticket-dashboard">
      <div className="ticket-dashboard-header">
        <h2>Support Tickets</h2>
        <p>View and manage customer support tickets</p>
      </div>

      <div className="ticket-filters">
        <button
          className={`filter-button ${filterStatus === 'all' ? 'active' : ''}`}
          onClick={() => setFilterStatus('all')}
        >
          All ({tickets.length})
        </button>
        <button
          className={`filter-button ${filterStatus === 'open' ? 'active' : ''}`}
          onClick={() => setFilterStatus('open')}
        >
          Open ({tickets.filter(t => t.status === 'open').length})
        </button>
        <button
          className={`filter-button ${filterStatus === 'in-progress' ? 'active' : ''}`}
          onClick={() => setFilterStatus('in-progress')}
        >
          In Progress ({tickets.filter(t => t.status === 'in-progress').length})
        </button>
        <button
          className={`filter-button ${filterStatus === 'resolved' ? 'active' : ''}`}
          onClick={() => setFilterStatus('resolved')}
        >
          Resolved ({tickets.filter(t => t.status === 'resolved').length})
        </button>
        <button
          className={`filter-button ${filterStatus === 'closed' ? 'active' : ''}`}
          onClick={() => setFilterStatus('closed')}
        >
          Closed ({tickets.filter(t => t.status === 'closed').length})
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="loading">Loading tickets...</div>
      ) : filteredTickets.length === 0 ? (
        <div className="empty-state">No tickets found</div>
      ) : (
        <div className="tickets-list">
          {filteredTickets.map(ticket => (
            <div key={ticket.id} className="ticket-card">
              <div className="ticket-header">
                <div className="ticket-info">
                  <h3 className="ticket-name">{ticket.name}</h3>
                  <span className="ticket-email">{ticket.email}</span>
                  <span className="ticket-date">{formatDate(ticket.createdAt)}</span>
                </div>
                <div className="ticket-status">
                  <select
                    value={ticket.status}
                    onChange={(e) => handleStatusChange(ticket.id, e.target.value as SupportTicket['status'])}
                    className="status-select"
                    style={{ borderColor: getStatusColor(ticket.status) }}
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                    <option value="closed">Closed</option>
                  </select>
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(ticket.status) }}
                  >
                    {ticket.status}
                  </span>
                </div>
              </div>
              
              <div className="ticket-question">
                <strong>Question:</strong>
                <p>{ticket.question}</p>
              </div>

              {ticket.selectedDepartments.length > 0 && (
                <div className="ticket-departments">
                  <strong>Departments:</strong>
                  <div className="department-tags">
                    {ticket.selectedDepartments.map(deptId => (
                      <span key={deptId} className="department-tag">
                        {getDepartmentName(deptId as any)}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="ticket-actions">
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(ticket.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

