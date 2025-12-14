import React from 'react';

export const Icon = ({ name, className = '' }) => {
  switch (name) {
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M20 2H7.5A2.5 2.5 0 0 0 5 4.5v13" />
          <path d="M7 6h13" />
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M5 3v18l15-9L5 3z" />
        </svg>
      );
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M3 3v18h18" />
          <path d="M8 12v4" />
          <path d="M12 8v8" />
          <path d="M16 5v11" />
        </svg>
      );
    case 'file':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
      );
    case 'question':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M9.09 9a3 3 0 1 1 5.82 1c0 2-3 2.5-3 4" />
          <path d="M12 19h.01" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
          <rect x="8" y="7" width="8" height="13" rx="2" />
        </svg>
      );
    case 'gift':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7" />
          <path d="M12 12V7" />
          <path d="M7 7a4 4 0 0 1 8 0" />
        </svg>
      );
    case 'shelf':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M3 6h18" />
          <path d="M6 6v14" />
          <path d="M18 6v14" />
          <path d="M3 12h18" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="white" className={className}>
          <path d="M23.5 6.2s-.2-1.6-.8-2.3c-.8-1-1.7-1-2.1-1.1C16.4 2 12 2 12 2s-4.4 0-8.6.8c-.4.1-1.3.1-2.1 1.1-.6.7-.8 2.3-.8 2.3S0 8 0 9.9v2.2C0 14 0.2 15.6.8 16.3c.8 1 1.9 1 2.4 1.1 1.8.2 7.5.7 8.5.7s4.4 0 8.6-.8c.4-.1 1.3-.1 2.1-1.1.6-.7.8-2.3.8-2.3S24 12 24 10.1V7.9c0-1.9-.5-1.9-.5-1.9z" />
          <polygon fill="#ff0000" points="10,8 16,12 10,16" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 3l1.5 3L17 8l-3.5 1L12 12l-1.5-3L7 8l3.5-2L12 3z" />
          <path d="M4 13l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2z" />
        </svg>
      );
    default:
      return null;
  }
};
z