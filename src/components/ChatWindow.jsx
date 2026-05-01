import React from 'react';
import { Vote, Info, Send } from 'lucide-react';
import Message, { TypingIndicator } from './Message';

const ChatWindow = ({ 
  messages, 
  inputValue, 
  setInputValue, 
  onSend, 
  onActionClick, 
  isTyping, 
  messagesEndRef 
}) => {
  return (
    <div className="app-container">
      <header className="chat-header">
        <div className="header-title-container">
          <div className="header-title">Voter Guide</div>
          <div className="status-badge">
            <span className="status-dot"></span>
            2026 Assistant
          </div>
        </div>
        <Info size={18} style={{ opacity: 0.5, cursor: 'pointer' }} />
      </header>

      <main className="chat-messages">
        {messages.map((msg, index) => (
          <Message 
            key={index} 
            msg={msg} 
            onActionClick={onActionClick} 
          />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </main>

      <div className="chat-input-container">
        <form className="chat-input-form" onSubmit={onSend}>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Type a message..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="send-btn" disabled={!inputValue.trim()}>
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
