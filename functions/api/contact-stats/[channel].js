const timeZone = 'America/Bogota';
const dayFormatter = new Intl.DateTimeFormat('en-CA', { timeZone });

export async function onRequest({ request, params, env, waitUntil }) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { ...headers, Allow: 'POST' } });
  }

  const url = new URL(request.url);
  const fetchSite = request.headers.get('Sec-Fetch-Site');
  // Con no-referrer, algunos navegadores envían Origin: null en el POST.
  if (fetchSite ? fetchSite !== 'same-origin' : request.headers.get('Origin') !== url.origin) {
    return new Response(null, { status: 403, headers });
  }

  const { channel } = params;
  const hasPayload = Number(request.headers.get('Content-Length')) > 0
    || request.headers.has('Transfer-Encoding');
  if ((channel !== 'whatsapp' && channel !== 'phone') || url.search || hasPayload) {
    return new Response(null, { status: 400, headers });
  }

  if (!env.CONTACT_STATS) return new Response(null, { status: 503, headers });

  try {
    const write = env.CONTACT_STATS.prepare(
      `INSERT INTO contact_stats (day, channel, clicks) VALUES (?, ?, 1)
       ON CONFLICT (day, channel) DO UPDATE SET clicks = clicks + 1`,
    ).bind(dayFormatter.format(new Date()), channel).run();

    waitUntil(write.catch(() => {}));
    await write;
    return new Response(null, { status: 204, headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}
