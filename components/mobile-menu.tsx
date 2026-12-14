'use client';

import { useRef, type ReactNode } from 'react';

export function MenuDisclosure({ children, label, className }: {
  children: ReactNode;
  label: string;
  className: string;
}) {
  const summary = useRef<HTMLElement>(null);

  return <details className={className}
    onKeyDown={event => {
      if (event.key === 'Escape' && event.currentTarget.open) {
        event.preventDefault();
        event.currentTarget.open = false;
        summary.current?.focus();
      }
    }}
    onClick={event => {
      if (event.target instanceof Element && event.target.closest('a')) {
        event.currentTarget.open = false;
      }
    }}>
    <summary ref={summary}>{label}</summary>
    {children}
  </details>;
}
