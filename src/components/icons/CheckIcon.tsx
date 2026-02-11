'use client';

import React from 'react';

interface CheckIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function CheckIcon({ size = 24, className = '', style }: CheckIconProps) {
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
        d="M9 16.17l-4.243-4.242a2 2 0 00-2.828 0l-3.889 3.889a2 2 0 100 2.828 0L12 19.828a2 2 0 100-2.828 0l-4.242-4.242a2 2 0 00-2.828 0z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );
}
