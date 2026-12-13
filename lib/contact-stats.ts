export function countContactClick(channel: 'whatsapp' | 'phone') {
  try {
    void fetch(`/api/contact-stats/${channel}`, {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {});
  } catch {
    // El contacto sigue su curso aunque el navegador bloquee la solicitud.
  }
}
