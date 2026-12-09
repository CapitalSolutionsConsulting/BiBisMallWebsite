import { Resend } from 'resend';
import { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, LEASING_TO_EMAIL } from 'astro:env/server';

export type Inbox = 'general' | 'leasing';

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Sends a form submission to the Zoho inbox through Resend. Returns false if email is not configured or fails. */
export async function sendEnquiry(opts: {
  inbox: Inbox;
  subject: string;
  replyTo: string;
  fields: [label: string, value: string | number | undefined][];
}): Promise<boolean> {
  const to = opts.inbox === 'leasing' ? (LEASING_TO_EMAIL ?? CONTACT_TO_EMAIL) : CONTACT_TO_EMAIL;
  if (!RESEND_API_KEY || !to) {
    console.error('Email not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL');
    return false;
  }
  const rows = opts.fields.filter(([, v]) => v !== undefined && v !== '');
  const text = rows.map(([k, v]) => `${k}:\n${v}`).join('\n\n');
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="color:#1f3b24">${escape(k)}</th><td style="white-space:pre-wrap">${escape(String(v))}</td></tr>`,
    )
    .join('')}</table>`;

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: to.split(',').map((s) => s.trim()),
    replyTo: opts.replyTo,
    subject: opts.subject,
    text,
    html,
  });
  if (error) {
    console.error('Resend error', error);
    return false;
  }
  return true;
}
