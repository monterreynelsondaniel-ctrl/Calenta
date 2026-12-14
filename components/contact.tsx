'use client';

import type { ReactNode } from 'react';
import { defaultMessage, phoneUrl, whatsappUrl } from '../lib/business';
import { track } from '../lib/analytics';
import { countContactClick } from '../lib/contact-stats';

type Props = {
  label: string;
  section: string;
  channel?: 'whatsapp' | 'phone' | 'selector';
  message?: string;
  className?: string;
  selection?: { event: 'service_selected' | 'coverage_selected'; slug: string };
  arrow?: boolean;
  icon?: ReactNode;
  trailingIcon?: ReactNode;
};

export function Contact({ label, section, channel = 'whatsapp', message = defaultMessage,
  className = 'button primary', selection, arrow = false, icon, trailingIcon }: Props) {
  const href = channel === 'selector' ? '#selector'
    : channel === 'phone' ? phoneUrl : whatsappUrl(message);
  const content = <>{icon ?? label}{trailingIcon}{arrow && <span aria-hidden="true">↗</span>}</>;

  if (!href) {
    return <a className={className} aria-label={icon ? label : undefined} href="#contacto-pendiente"
      onClick={() => {
        track('contact_cta_click', section, { channel });
        if (selection) track(selection.event, section, { selection: selection.slug });
      }}>{content}</a>;
  }

  return <a className={className} aria-label={icon ? label : undefined} href={href}
    onClick={() => {
      if (channel !== 'selector') countContactClick(channel);
      track('contact_cta_click', section, { channel });
      if (selection) track(selection.event, section, { selection: selection.slug });
      if (channel === 'whatsapp') track('whatsapp_click', section);
      if (channel === 'phone') track('phone_click', section);
    }}>{content}</a>;
}
