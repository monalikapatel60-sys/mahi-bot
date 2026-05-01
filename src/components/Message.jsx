import React from 'react';
import QuickActions from './QuickActions';

const Message = ({ msg, onActionClick, isTyping }) => {
  return (
    <div className={`message ${msg.type}`}>
      <div className="message-bubble">
        {msg.text.split('\n').map((line, i) => (
          <p key={i}>{line}</p>
        ))}
        {msg.actions && (
          <QuickActions actions={msg.actions} onActionClick={onActionClick} />
        )}
      </div>
      <span className="message-time">{msg.time}</span>
    </div>
  );
};

export const TypingIndicator = () => (
  <div className="message bot">
    <div className="message-bubble">
      <div className="typing-indicator">
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
        <span className="typing-dot"></span>
      </div>
    </div>
  </div>
);

export default Message;
