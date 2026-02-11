'use client';

import React from 'react';

interface PlusIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function PlusIcon({ size = 24, className = '', style }: PlusIconProps) {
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
        d="M12 4a1 1 0 011 1v1a1 1 0 011-1h1a1 1 0 011-1v-1a1 1 0 011-1h-1a1 1 0 011 1z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
