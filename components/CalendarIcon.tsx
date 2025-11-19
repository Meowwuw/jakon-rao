import React from 'react';

interface CalendarIconProps {
  className?: string;
}

const CalendarIcon: React.FC<CalendarIconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <defs>
      <linearGradient id="calendar-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#487D32', stopOpacity: 1 }} />
        <stop offset="50%" style={{ stopColor: '#36835B', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#1D8D93', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <path
      fillRule="evenodd"
      d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 2.25a.75.75 0 01.75.75v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H4.5a3 3 0 01-3-3V7.5a3 3 0 013-3h.75V3.75A.75.75 0 016 3a.75.75 0 01.75-.75zM4.5 9.75a.75.75 0 000 1.5h15a.75.75 0 000-1.5H4.5z"
      clipRule="evenodd"
    />
  </svg>
);

export default CalendarIcon;