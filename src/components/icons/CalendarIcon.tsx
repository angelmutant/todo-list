'use client';

import React from 'react';

interface CalendarIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function CalendarIcon({ size = 24, className = '', style }: CalendarIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
    >
      <path
        d="M19 3h-1V1a2 2 0 012-2h14a2 2 0 012 2v1h1m-1 4h14a1 1 0 011-1v4a1 1 0 011-1h-14a2 2 0 01-2v-2a2 2 0 01 2h14a2 2 0 01 2v-2a2 2 0 01 2z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
