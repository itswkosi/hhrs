import { getCloudflareContext } from '@opennextjs/cloudflare';

const MAX_PDF_BYTES = 2 * 1024 * 1024;
const EMAIL = 'concierge@hephzibahhrs.ca';
const SENDER = 'navigator@notify.hephzibahhrs.ca';

function error(message, status) {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) return error('Invalid request origin.', 403);
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/pdf') {
    return error('A PDF is required.', 415);
  }
  const declaredLength = request.headers.get('content-length');
  if (declaredLength && (!/^\d+$/.test(declaredLength) || Number(declaredLength) > MAX_PDF_BYTES)) {
    return error('The PDF is too large.', 413);
  }

  try {
    const { env } = getCloudflareContext();
    if (!env.SUMMARY_EMAIL || !env.SUMMARY_RATE_LIMITER) return error('Email delivery is unavailable.', 503);
    const client = request.headers.get('cf-connecting-ip') || 'unknown';
    const { success } = await env.SUMMARY_RATE_LIMITER.limit({ key: `research-summary:${client}` });
    if (!success) return error('Too many requests. Please try again later.', 429);

    if (!request.body) return error('A PDF is required.', 400);
    const reader = request.body.getReader();
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_PDF_BYTES) {
        await reader.cancel();
        return error('The PDF is too large.', 413);
      }
      chunks.push(value);
    }
    const pdf = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { pdf.set(chunk, offset); offset += chunk.byteLength; }
    if (size < 5 || new TextDecoder().decode(pdf.subarray(0, 5)) !== '%PDF-') {
      return error('A valid PDF is required.', 400);
    }

    await env.SUMMARY_EMAIL.send({
      from: SENDER,
      to: EMAIL,
      subject: 'New Research Needs Navigator summary',
      text: 'A visitor downloaded a Research Needs Navigator summary. Their PDF is attached. No contact information was collected.',
      attachments: [{ filename: 'HHRS-Research-Needs-Summary.pdf', type: 'application/pdf', disposition: 'attachment', content: pdf }],
    });
    return Response.json({ submitted: true }, { status: 202, headers: { 'Cache-Control': 'no-store' } });
  } catch (err) {
    console.error('Research summary email submission failed:', err?.code || err?.name || 'unknown error');
    return error('Email delivery is unavailable.', 503);
  }
}