'use client';

import { useRef, type ReactNode } from 'react';

export function MobileMenu({ children }: { children: ReactNode }) {
  const summary = useRef<HTMLElement>(null);

  return <details className="mobile-menu"
    onKeyDown={event => {
      if (event.key === 'Escape' && event.currentTarget.open) {
        event.currentTarget.open = false;
        summary.current?.focus();
      }
    }}
    onClick={event => {
      if (event.target instanceof Element && event.target.closest('a')) {
        event.currentTarget.open = false;
      }
    }}>
    <summary ref={summary}>Menú</summary>
    <nav aria-label="Navegación móvil">{children}</nav>
  </details>;
}
