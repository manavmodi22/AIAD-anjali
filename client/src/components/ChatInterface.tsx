import { useState, useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import DepartmentSelector from './DepartmentSelector';
import SupportTicketPrompt from './SupportTicketPrompt';
import SupportTicketForm from './SupportTicketForm';
import { sendQuestion } from '../services/api';
import { useSessionStorage } from '../hooks/useSessionStorage';
import { DepartmentId } from '../types/departments';
import './ChatInterface.css';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatInterfaceProps {
  sessionId: string | null;
}

const SELECTED_DEPARTMENTS_KEY = 'selectedDepartments';

export default function ChatInterface({ sessionId }: ChatInterfaceProps) {
  // Chat history is NOT persisted - messages are only in memory for the current session
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedDepartments, setSelectedDepartments] = useSessionStorage<DepartmentId[]>(SELECTED_DEPARTMENTS_KEY, []);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTicketPrompt, setShowTicketPrompt] = useState(false);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [unansweredQuestion, setUnansweredQuestion] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // No chat history persistence - messages are only in memory for the current session

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || !sessionId || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await sendQuestion(userMessage.text, sessionId, selectedDepartments);

      if (response.success && response.answer) {
        // Check if this is an "I don't know" response
        if (response.isUnknown) {
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: response.answer,
            isUser: false,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, assistantMessage]);
          
          // Store unanswered question and show ticket prompt
          setUnansweredQuestion(userMessage.text);
          setShowTicketPrompt(true);
        } else {
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: response.answer,
            isUser: false,
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, assistantMessage]);
        }
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: `Error: ${response.error || 'Failed to get answer'}`,
          isUser: false,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error: any) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Error: ${error.message || 'Failed to send question'}`,
        isUser: false,
        timestamp: new Date(),
      };
        setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-interface">
      {messages.length === 0 && (
        <DepartmentSelector
          selectedDepartments={selectedDepartments}
          onSelectionChange={setSelectedDepartments}
        />
      )}
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <h3>How can I help you today?</h3>
            <p>Ask me anything about CDK Global services and support.</p>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
          ))
        )}
        {isLoading && (
          <div className="message-bubble assistant">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        {showTicketPrompt && !showTicketForm && (
          <SupportTicketPrompt
            onYes={() => {
              setShowTicketPrompt(false);
              setShowTicketForm(true);
            }}
            onNo={() => {
              setShowTicketPrompt(false);
            }}
          />
        )}
        {showTicketForm && (
          <SupportTicketForm
            question={unansweredQuestion}
            selectedDepartments={selectedDepartments}
            onCancel={() => {
              setShowTicketForm(false);
            }}
            onSuccess={() => {
              setShowTicketForm(false);
              setShowTicketPrompt(false);
              // Show success message
              const successMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: 'Your support ticket has been created successfully. You can view it in the Support Tickets tab.',
                isUser: false,
                timestamp: new Date(),
              };
              setMessages((prev) => [...prev, successMessage]);
            }}
          />
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <textarea
            ref={inputRef}
            className="chat-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about CDK Global services..."
            disabled={!sessionId || isLoading}
            rows={1}
          />
          <button
            className="chat-send-button"
            onClick={handleSend}
            disabled={!inputValue.trim() || !sessionId || isLoading}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

