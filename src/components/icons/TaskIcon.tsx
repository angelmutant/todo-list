'use client';

import React from 'react';

interface TaskIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function TaskIcon({ size = 24, className = '', style }: TaskIconProps) {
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
        d="M9 11H7C5.686 11 4 9.314 4S5.686 4 4 9.314 4 4 11H7m0 7h2v2H7c-1.103 0-2 .897-2-2s-.897-2-2H5c-1.103 0-2 .897-2-2s-.897-2-2z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
