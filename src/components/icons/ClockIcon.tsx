'use client';

import React from 'react';

interface ClockIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function ClockIcon({ size = 24, className = '', style }: ClockIconProps) {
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
        d="M12 8a4 4 0 014 4 4 4 0 014-4 4 4 0 014 4zm0 1a1 1 0 011 1v1a1 1 0 011 1h1a1 1 0 011 1v-1a1 1 0 011 1h-1a1 1 0 011 1z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
