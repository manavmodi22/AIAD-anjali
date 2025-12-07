import { v4 as uuidv4 } from 'uuid';
import { DepartmentId } from '../types/departments';

export interface SupportTicket {
  id: string;
  name: string;
  email: string;
  question: string;
  selectedDepartments: DepartmentId[];
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: Date;
  updatedAt: Date;
  sessionId?: string;
}

// In-memory store for support tickets (in production, use a database)
const tickets = new Map<string, SupportTicket>();

/**
 * Create a new support ticket
 */
export function createTicket(
  name: string,
  email: string,
  question: string,
  selectedDepartments: DepartmentId[] = [],
  sessionId?: string
): SupportTicket {
  const now = new Date();
  const ticket: SupportTicket = {
    id: uuidv4(),
    name,
    email,
    question,
    selectedDepartments,
    status: 'open',
    createdAt: now,
    updatedAt: now,
    sessionId,
  };

  tickets.set(ticket.id, ticket);
  return ticket;
}

/**
 * Get all tickets
 */
export function getAllTickets(): SupportTicket[] {
  return Array.from(tickets.values()).sort((a, b) => 
    b.createdAt.getTime() - a.createdAt.getTime() // Most recent first
  );
}

/**
 * Get ticket by ID
 */
export function getTicketById(ticketId: string): SupportTicket | undefined {
  return tickets.get(ticketId);
}

/**
 * Update ticket status
 */
export function updateTicketStatus(
  ticketId: string,
  status: SupportTicket['status']
): boolean {
  const ticket = tickets.get(ticketId);
  if (!ticket) {
    return false;
  }

  ticket.status = status;
  ticket.updatedAt = new Date();
  tickets.set(ticketId, ticket);
  return true;
}

/**
 * Delete a ticket
 */
export function deleteTicket(ticketId: string): boolean {
  return tickets.delete(ticketId);
}

/**
 * Get tickets by status
 */
export function getTicketsByStatus(status: SupportTicket['status']): SupportTicket[] {
  return Array.from(tickets.values())
    .filter(ticket => ticket.status === status)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

