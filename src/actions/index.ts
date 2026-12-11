import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro/zod';
import { verifyTurnstile } from '../lib/turnstile';
import { sendEnquiry } from '../lib/email';

// Empty form fields arrive as null, so optional fields accept null and normalise to undefined.
const optional = (max: number) =>
  z.string().trim().max(max).nullish().transform((v) => v || undefined);
const required = (msg: string, max: number) => z.string(msg).trim().min(1, msg).max(max);
const email = z.email({ error: 'Enter an email address like name@example.com' }).max(200);
const honeypot = z.string().max(0).nullish();
const turnstile = z.string().nullish();

export const ENQUIRY_TYPES = {
  opening: 'Opening information',
  leasing: 'Leasing',
  general: 'General enquiry',
} as const;

export const BUSINESS_TYPES = {
  retail: 'Retail',
  food: 'Food and beverage',
  personal: 'Personal services',
  professional: 'Professional services',
  health: 'Health and wellness',
  other: 'Other',
} as const;

const keys = <T extends Record<string, string>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];

async function guard(token: string | null | undefined, trap: string | null | undefined, ip: string | null) {
  if (trap) throw new ActionError({ code: 'BAD_REQUEST', message: 'Your message could not be sent.' });
  if (!(await verifyTurnstile(token, ip))) {
    throw new ActionError({ code: 'FORBIDDEN', message: 'The spam check did not pass. Reload the page and try again.' });
  }
}

const sendFailed = () =>
  new ActionError({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Your message could not be sent right now. Please try again in a few minutes.',
  });

export const INTERESTS = {
  bakery: 'Bakery or café',
  restaurant: 'Restaurant',
  health: 'Health services',
  kids: 'Kids’ activities',
  services: 'Everyday services',
  events: 'Community events',
} as const;

export const server = {
  subscribe: defineAction({
    accept: 'form',
    input: z.object({
      email,
      interests: z.array(z.enum(keys(INTERESTS))).max(10).nullish(),
      website: honeypot,
      'cf-turnstile-response': turnstile,
    }),
    handler: async (input, ctx) => {
      await guard(input['cf-turnstile-response'], input.website, ctx.request.headers.get('cf-connecting-ip'));
      const picked = (input.interests ?? []).map((k) => INTERESTS[k]).join(', ');
      const ok = await sendEnquiry({
        inbox: 'general',
        subject: `Opening updates sign-up: ${input.email}`,
        replyTo: input.email,
        fields: [
          ['Email', input.email],
          ['Would like to see', picked || undefined],
        ],
      });
      if (!ok) throw sendFailed();
      return { ok: true };
    },
  }),

  contact: defineAction({
    accept: 'form',
    input: z.object({
      name: required('Enter your name', 120),
      email,
      type: z.enum(keys(ENQUIRY_TYPES), 'Choose an enquiry type'),
      message: required('Enter a message', 5000),
      website: honeypot,
      'cf-turnstile-response': turnstile,
    }),
    handler: async (input, ctx) => {
      await guard(input['cf-turnstile-response'], input.website, ctx.request.headers.get('cf-connecting-ip'));
      const ok = await sendEnquiry({
        inbox: input.type === 'leasing' ? 'leasing' : 'general',
        subject: `Website enquiry (${ENQUIRY_TYPES[input.type]}) from ${input.name}`,
        replyTo: input.email,
        fields: [
          ['Name', input.name],
          ['Email', input.email],
          ['Enquiry type', ENQUIRY_TYPES[input.type]],
          ['Message', input.message],
        ],
      });
      if (!ok) throw sendFailed();
      return { ok: true };
    },
  }),

  leasing: defineAction({
    accept: 'form',
    input: z.object({
      name: required('Enter your name', 120),
      email,
      phone: optional(40),
      business: optional(160),
      businessType: z.enum(keys(BUSINESS_TYPES), 'Choose a type of business'),
      space: optional(60),
      plans: optional(5000),
      website: honeypot,
      'cf-turnstile-response': turnstile,
    }),
    handler: async (input, ctx) => {
      await guard(input['cf-turnstile-response'], input.website, ctx.request.headers.get('cf-connecting-ip'));
      const ok = await sendEnquiry({
        inbox: 'leasing',
        subject: `Leasing enquiry from ${input.business || input.name}`,
        replyTo: input.email,
        fields: [
          ['Name', input.name],
          ['Email', input.email],
          ['Phone', input.phone],
          ['Business name', input.business],
          ['Type of business', BUSINESS_TYPES[input.businessType]],
          ['Space needed', input.space],
          ['Plans', input.plans],
        ],
      });
      if (!ok) throw sendFailed();
      return { ok: true };
    },
  }),
};
