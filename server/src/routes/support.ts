import express, { Request, Response } from 'express';
import { createTicket, getAllTickets, getTicketById, updateTicketStatus, deleteTicket } from '../utils/ticketManager';
import { validateDepartmentIds, DepartmentId } from '../types/departments';

const router = express.Router();

interface SupportTicketRequest {
  name: string;
  email: string;
  question: string;
  selectedDepartments: string[];
}

// POST /api/support - Create a new support ticket
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, question, selectedDepartments }: SupportTicketRequest = req.body;

    // Validation
    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Name is required'
      });
    }

    if (!email || !email.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Email is required'
      });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Invalid email address'
      });
    }

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Question is required'
      });
    }

    // Validate and convert department IDs
    const departmentIds: DepartmentId[] = selectedDepartments && Array.isArray(selectedDepartments)
      ? validateDepartmentIds(selectedDepartments)
      : [];

    // Get session ID from headers if available
    const sessionId = req.headers['x-session-id'] as string | undefined;

    // Create ticket
    const ticket = createTicket(
      name.trim(),
      email.trim(),
      question.trim(),
      departmentIds,
      sessionId
    );

    res.json({
      success: true,
      ticket: {
        id: ticket.id,
        name: ticket.name,
        email: ticket.email,
        question: ticket.question,
        selectedDepartments: ticket.selectedDepartments,
        status: ticket.status,
        createdAt: ticket.createdAt.toISOString(),
        updatedAt: ticket.updatedAt.toISOString(),
      },
      message: 'Support ticket created successfully'
    });
  } catch (error: any) {
    console.error('Support ticket error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to process support ticket'
    });
  }
});

// GET /api/support - Get all tickets
router.get('/', (req: Request, res: Response) => {
  try {
    const tickets = getAllTickets();
    res.json({
      success: true,
      tickets: tickets.map(ticket => ({
        id: ticket.id,
        name: ticket.name,
        email: ticket.email,
        question: ticket.question,
        selectedDepartments: ticket.selectedDepartments,
        status: ticket.status,
        createdAt: ticket.createdAt.toISOString(),
        updatedAt: ticket.updatedAt.toISOString(),
      }))
    });
  } catch (error: any) {
    console.error('Get tickets error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve tickets'
    });
  }
});

// PATCH /api/support/:ticketId - Update ticket status
router.patch('/:ticketId', (req: Request, res: Response) => {
  try {
    const { ticketId } = req.params;
    const { status } = req.body;

    const validStatuses = ['open', 'in-progress', 'resolved', 'closed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: `Status must be one of: ${validStatuses.join(', ')}`
      });
    }

    const success = updateTicketStatus(ticketId, status);
    if (!success) {
      return res.status(404).json({
        success: false,
        error: 'Ticket not found'
      });
    }

    const ticket = getTicketById(ticketId);
    res.json({
      success: true,
      ticket: {
        id: ticket!.id,
        name: ticket!.name,
        email: ticket!.email,
        question: ticket!.question,
        selectedDepartments: ticket!.selectedDepartments,
        status: ticket!.status,
        createdAt: ticket!.createdAt.toISOString(),
        updatedAt: ticket!.updatedAt.toISOString(),
      }
    });
  } catch (error: any) {
    console.error('Update ticket error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to update ticket'
    });
  }
});

// DELETE /api/support/:ticketId - Delete a ticket
router.delete('/:ticketId', (req: Request, res: Response) => {
  try {
    const { ticketId } = req.params;
    const success = deleteTicket(ticketId);
    
    if (!success) {
      return res.status(404).json({
        success: false,
        error: 'Ticket not found'
      });
    }

    res.json({
      success: true,
      message: 'Ticket deleted successfully'
    });
  } catch (error: any) {
    console.error('Delete ticket error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete ticket'
    });
  }
});

export default router;

