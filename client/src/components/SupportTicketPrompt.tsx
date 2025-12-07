import './SupportTicketPrompt.css';

interface SupportTicketPromptProps {
  onYes: () => void;
  onNo: () => void;
}

export default function SupportTicketPrompt({ onYes, onNo }: SupportTicketPromptProps) {
  return (
    <div className="support-ticket-prompt">
      <div className="support-ticket-prompt-content">
        <p>Would you like me to help log a support ticket?</p>
        <div className="support-ticket-prompt-buttons">
          <button className="support-ticket-button support-ticket-button-yes" onClick={onYes}>
            Yes
          </button>
          <button className="support-ticket-button support-ticket-button-no" onClick={onNo}>
            No
          </button>
        </div>
      </div>
    </div>
  );
}

