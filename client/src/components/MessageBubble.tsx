import React from 'react';
import ReactMarkdown from 'react-markdown';
import { formatAnswer, formatSourcesForDisplay } from '../utils/answerFormatter';
import './MessageBubble.css';

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: Date;
}

export default function MessageBubble({ message, isUser, timestamp }: MessageBubbleProps) {
  // Format answer for assistant messages (extract sources, parse markdown)
  const formatted = !isUser ? formatAnswer(message) : null;
  const displayContent = formatted ? formatted.content : message;
  const sources = formatted ? formatted.sources : [];
  const hasMarkdown = formatted ? formatted.hasMarkdown : false;

  return (
    <div className={`message-bubble ${isUser ? 'user' : 'assistant'}`}>
      <div className="message-content">
        {hasMarkdown && !isUser ? (
          <ReactMarkdown
            components={{
              p: ({ children }) => <p className="markdown-paragraph">{children}</p>,
              ul: ({ children }) => <ul className="markdown-list">{children}</ul>,
              ol: ({ children }) => <ol className="markdown-list">{children}</ol>,
              li: ({ children }) => <li className="markdown-list-item">{children}</li>,
              strong: ({ children }) => <strong className="markdown-bold">{children}</strong>,
              em: ({ children }) => <em className="markdown-italic">{children}</em>,
              code: ({ children }) => <code className="markdown-code">{children}</code>,
              h1: ({ children }) => <h1 className="markdown-heading markdown-h1">{children}</h1>,
              h2: ({ children }) => <h2 className="markdown-heading markdown-h2">{children}</h2>,
              h3: ({ children }) => <h3 className="markdown-heading markdown-h3">{children}</h3>,
            }}
          >
            {displayContent}
          </ReactMarkdown>
        ) : (
          displayContent.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < displayContent.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))
        )}
        {sources.length > 0 && (
          <div className="message-sources">
            {formatSourcesForDisplay(sources)}
          </div>
        )}
      </div>
      {timestamp && (
        <div className="message-timestamp">
          {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      )}
    </div>
  );
}

