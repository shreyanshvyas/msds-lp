import { z } from 'zod';

/**
 * NOTE on spam protection in this architecture: Vite is a client-only build
 * (no server/API routes), so there is no server to issue/verify a real CSRF
 * token. `formOpenedAt` is a lightweight, best-effort bot heuristic instead
 * (rejects submissions faster than a human could plausibly fill the form) —
 * combined with the honeypot field. Neither is a substitute for real
 * server-side validation. If you add a backend (a small serverless function,
 * or your own API), re-introduce a real CSRF/rate-limit check there — see
 * README.md "Lead capture & security" for details.
 */
export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(200),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(20)
    .regex(/^[0-9+()\-\s]+$/, 'Please enter a valid phone number'),
  country: z.string().trim().min(2, 'Please select your country of residence').max(100),
  intake: z.string().trim().min(2, 'Please select a preferred intake').max(50),
  message: z.string().trim().max(1000).optional().or(z.literal('')),
  // Honeypot — must stay empty. Real users never see or fill this field.
  companyWebsite: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
  // UTM / attribution — populated client-side from the URL, optional.
  utmSource: z.string().max(200).optional(),
  utmMedium: z.string().max(200).optional(),
  utmCampaign: z.string().max(200).optional(),
  // Timestamp (ms) of when the form was rendered; used as a simple bot heuristic.
  formOpenedAt: z.number(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;

export const countryOptions = [
  'India',
  'United States',
  'United Arab Emirates',
  'United Kingdom',
  'Canada',
  'Australia',
  'Other',
];

export const intakeOptions = ['March 2026'];
