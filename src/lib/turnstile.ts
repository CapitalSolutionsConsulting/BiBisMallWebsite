import { TURNSTILE_SECRET_KEY } from 'astro:env/server';

/**
 * Verifies a Cloudflare Turnstile token.
 * Without a secret the check is skipped in `astro dev` only. A production build with no secret refuses every
 * submission, so a missing Cloudflare secret can never quietly switch spam protection off.
 * (For a preview deploy, use Cloudflare's always-pass test secret 1x0000000000000000000000000000000AA.)
 */
export async function verifyTurnstile(token: string | null | undefined, ip?: string | null): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    if (import.meta.env.DEV) return true;
    console.error('Turnstile not configured: set the TURNSTILE_SECRET_KEY secret. Refusing form submission.');
    return false;
  }
  if (!token) return false;
  const body = new FormData();
  body.append('secret', TURNSTILE_SECRET_KEY);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
