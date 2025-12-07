import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import DocumentManager from './components/DocumentManager';
import TicketDashboard from './components/TicketDashboard';
import { useSessionId } from './hooks/useSessionStorage';
import './styles/App.css';

function App() {
  const [sessionId] = useSessionId();
  const [activeTab, setActiveTab] = useState<'chat' | 'documents' | 'tickets'>('chat');

  return (
    <div className="app">
      <div className="app-container">
        <div className="app-tabs">
          <button
            className={`tab-button ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            Chat
          </button>
          <button
            className={`tab-button ${activeTab === 'documents' ? 'active' : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            Document Management
          </button>
          <button
            className={`tab-button ${activeTab === 'tickets' ? 'active' : ''}`}
            onClick={() => setActiveTab('tickets')}
          >
            Support Tickets
          </button>
        </div>
        {activeTab === 'chat' ? (
          <ChatInterface sessionId={sessionId} />
        ) : activeTab === 'documents' ? (
          <DocumentManager />
        ) : (
          <TicketDashboard />
        )}
      </div>
    </div>
  );
}

export default App;

