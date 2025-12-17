import React from 'react';

const Logo = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="16" cy="16" r="15.5" stroke="#1E3A5F" strokeWidth="1" />
    <g fill="#D98A6D" stroke="#D98A6D" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round">
      {/* House shape */}
      <path d="M10 22V14.5L16 10L22 14.5V22H10Z" fill="none" strokeWidth="1.2" />
      
      {/* Heart */}
      <path d="M15.9999 12.8C15.5999 12.4 14.9999 12.4 14.5999 12.8C14.1999 13.2 14.1999 13.8 14.5999 14.2L15.9999 15.6L17.3999 14.2C17.7999 13.8 17.7999 13.2 17.3999 12.8C16.9999 12.4 16.3999 12.4 15.9999 12.8Z" fill="#D98A6D" stroke="none" />

      {/* Towels */}
      <rect x="12" y="19" width="4" height="1" rx="0.5" fill="none" />
      <rect x="12" y="17.5" width="4" height="1" rx="0.5" fill="none" />

      {/* Plant */}
      <rect x="17" y="18" width="2" height="3" rx="0.5" fill="none"/>
      <path d="M18 18V17c0-1-1-1-1-1" stroke="#D98A6D" strokeWidth="0.8" fill="none" />
      <path d="M18 18V17c0-1,1-1,1-1" stroke="#D98A6D" strokeWidth="0.8" fill="none" />
    </g>

    {/* Leaves */}
    <g stroke="#D98A6D" strokeLinecap="round" fill="none">
        <path d="M9 18c-2-1-3-3-2-5" strokeWidth="1.2" />
        <path d="M8 19c-1-1-1-2 0-3" strokeWidth="1.0" />
        <path d="M7.5 20.5c-0.5-0.5-0.5-1 0-1.5" strokeWidth="0.8" />
        <path d="M23 18c2-1 3-3 2-5" strokeWidth="1.2" />
        <path d="M24 19c1-1 1-2 0-3" strokeWidth="1.0" />
        <path d="M24.5 20.5c0.5-0.5 0.5-1 0-1.5" strokeWidth="0.8" />
    </g>
  </svg>
);

export default Logo;
