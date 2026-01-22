import React from 'react';
import { Loader2, AlertCircle, Info, CheckCircle, XCircle } from 'lucide-react';

// Loading Spinner Component
export const Loader = ({ size = 'medium', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'loader-small',
    medium: 'loader-medium',
    large: 'loader-large',
  };

  return (
    <div className={`loader-container ${sizeClasses[size]}`}>
      <Loader2 className="loader-spinner" />
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
};

// Message Component for displaying errors, info, success messages
export const Message = ({ type = 'info', message, onClose }) => {
  const icons = {
    error: <AlertCircle className="message-icon" />,
    info: <Info className="message-icon" />,
    success: <CheckCircle className="message-icon" />,
    warning: <AlertCircle className="message-icon" />,
  };

  if (!message) return null;

  return (
    <div className={`message message-${type}`}>
      {icons[type]}
      <span className="message-text">{message}</span>
      {onClose && (
        <button className="message-close" onClick={onClose}>
          <XCircle size={18} />
        </button>
      )}
    </div>
  );
};

// Page Header Component
export const PageHeader = ({ title, subtitle }) => (
  <div className="page-header">
    <h1 className="page-title">{title}</h1>
    {subtitle && <p className="page-subtitle">{subtitle}</p>}
  </div>
);

// Empty State Component
export const EmptyState = ({ icon: Icon, title, message }) => (
  <div className="empty-state">
    {Icon && <Icon className="empty-state-icon" size={48} />}
    <h3 className="empty-state-title">{title}</h3>
    {message && <p className="empty-state-message">{message}</p>}
  </div>
);

// Container Component for consistent layout
export const Container = ({ children, className = '' }) => (
  <div className={`container ${className}`}>{children}</div>
);

// Grid Component for card layouts
export const Grid = ({ children, columns = 3, className = '' }) => (
  <div className={`grid grid-cols-${columns} ${className}`}>{children}</div>
);
