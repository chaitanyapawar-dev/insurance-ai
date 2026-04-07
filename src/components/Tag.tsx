import React from 'react';

type TagColor = 'blue' | 'green' | 'amber' | 'red' | 'teal';

interface TagProps {
  children: React.ReactNode;
  variant: TagColor;
  className?: string;
}

export default function Tag({ children, variant, className = '' }: TagProps) {
  return (
    <span
      className={`tag-${variant} inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full var(--font-dm-mono) font-medium border ${className}`}
      style={{ fontFamily: 'var(--font-dm-mono), monospace' }}
    >
      {children}
    </span>
  );
}
