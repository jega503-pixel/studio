import React from 'react';

const Logo = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="16" cy="16" r="15" stroke="#1E3A5F" strokeWidth="2" />
    <g fill="#D98A6D">
      {/* House shape */}
      <path d="M10 22V14.5L16 10L22 14.5V22H10Z" stroke="#D98A6D" strokeWidth="1.2" strokeLinejoin="round" />
      
      {/* Heart */}
      <path d="M15.4,13.5c-0.4-0.4-1-0.4-1.4,0C13.6,13.9,13.6,14.5,14,14.9l1.4,1.4l1.4-1.4c0.4-0.4,0.4-1,0-1.4C16.4,13.1,15.8,13.1,15.4,13.5z" />

      {/* Towels */}
      <rect x="12" y="19" width="4" height="1" rx="0.5" />
      <rect x="12" y="17.5" width="4" height="1" rx="0.5" />

      {/* Plant */}
      <rect x="17" y="18" width="2" height="3" rx="0.5"/>
      <path d="M18 18V17c0-1-1-1-1-1" stroke="#D98A6D" strokeWidth="0.8" />
      <path d="M18 18V17c0-1,1-1,1-1" stroke="#D98A6D" strokeWidth="0.8" />
    </g>

    {/* Leaves */}
    <path d="M9 18c-2-1-3-3-2-5" stroke="#D98A6D" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M8 19c-1-1-1-2 0-3" stroke="#D98A6D" strokeWidth="1.0" strokeLinecap="round" />
    <path d="M7.5 20.5c-0.5-0.5-0.5-1 0-1.5" stroke="#D98A6D" strokeWidth="0.8" strokeLinecap="round" />

    <path d="M23 18c2-1 3-3 2-5" stroke="#D98A6D" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M24 19c1-1 1-2 0-3" stroke="#D98A6D" strokeWidth="1.0" strokeLinecap="round" />
    <path d="M24.5 20.5c0.5-0.5 0.5-1 0-1.5" stroke="#D98A6D" strokeWidth="0.8" strokeLinecap="round" />
  </svg>
);

export default Logo;
