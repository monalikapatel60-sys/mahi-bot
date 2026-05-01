import React from 'react';

const QuickActions = ({ actions, onActionClick }) => {
  return (
    <div className="quick-actions">
      {actions.map(action => (
        <button 
          key={action.id} 
          className="action-btn" 
          onClick={() => onActionClick(action.id)}
        >
          {action.icon && <action.icon size={12} style={{ marginRight: '4px' }} />}
          {action.label}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
