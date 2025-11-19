import React from 'react';

interface CustomCloseIconProps {
  className?: string;
}

const CustomCloseIcon: React.FC<CustomCloseIconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default CustomCloseIcon;