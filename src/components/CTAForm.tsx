import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { leadSchema, type LeadFormValues, countryOptions, intakeOptions } from '@/lib/validations';
import { trackEvent } from '@/lib/analytics';

const MIN_FILL_TIME_MS = 3000; // best-effort bot heuristic — see lib/validations.ts

function getUtmParams() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get('utm_source') || undefined,
    utmMedium: params.get('utm_medium') || undefined,
    utmCampaign: params.get('utm_campaign') || undefined,
  };
}

const formOpenedAt = Date.now();

export default function CTAForm({ onSuccess }: { onSuccess?: () => void }) {
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: { companyWebsite: '', message: '', formOpenedAt },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setSubmitState('submitting');
    setServerError(null);

    // Honeypot or too-fast submission — silently "succeed" without sending,
    // so bots don't learn to work around the check.
    if (values.companyWebsite || Date.now() - values.formOpenedAt < MIN_FILL_TIME_MS) {
      setSubmitState('success');
      reset();
      onSuccess?.();
      return;
    }

    const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined;

    const payload = {
      ...values,
      ...getUtmParams(),
      program: 'MS Data Science (edept x Mahindra University x Illinois Tech)',
      submittedAt: new Date().toISOString(),
    };

    try {
      if (!webhookUrl) {
        // No webhook configured — log locally so the lead isn't silently lost
        // during development. Set VITE_LEAD_WEBHOOK_URL before deploying.
        console.info('Lead captured (no VITE_LEAD_WEBHOOK_URL configured):', payload);
      } else {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Webhook responded with status ${res.status}`);
      }

      trackEvent('generate_lead', { form_name: 'msds_iitc_mu_cta' });
      setSubmitState('success');
      reset();
      onSuccess?.();
    } catch (err) {
      setSubmitState('error');
      setServerError(
        err instanceof Error
          ? `Something went wrong sending your details (${err.message}). Please try again.`
          : 'Something went wrong. Please try again.',
      );
    }
  };

  if (submitState === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl bg-edept-light-blue/40 p-8 text-center"
        role="status"
      >
        <h3 className="text-xl text-edept-dark">You&apos;re on the list!</h3>
        <p className="mt-2 text-base text-slate-600">
          Thanks for your interest in the M.S. Data Science program. An edept
          admissions counselor will reach out shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot — hidden from real users via off-screen positioning, not display:none (some bots skip those). */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input id="companyWebsite" tabIndex={-1} autoComplete="off" {...register('companyWebsite')} />
      </div>

      <input type="hidden" {...register('formOpenedAt', { valueAsNumber: true })} value={formOpenedAt} />

      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
          Full name
        </label>
        <input
          id="name"
          type="text"
          className="w-full rounded-xl border border-edept-light-gray px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
          {...register('name')}
        />
        {errors.name && <p className="mt-1 text-sm text-edept-red">{errors.name.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="w-full rounded-xl border border-edept-light-gray px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
            {...register('email')}
          />
          {errors.email && <p className="mt-1 text-sm text-edept-red">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            className="w-full rounded-xl border border-edept-light-gray px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
            {...register('phone')}
          />
          {errors.phone && <p className="mt-1 text-sm text-edept-red">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="country" className="mb-1 block text-sm font-medium text-slate-700">
            Country of residence
          </label>
          <select
            id="country"
            className="w-full rounded-xl border border-edept-light-gray bg-white px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
            defaultValue=""
            {...register('country')}
          >
            <option value="" disabled>
              Select a country
            </option>
            {countryOptions.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.country && <p className="mt-1 text-sm text-edept-red">{errors.country.message}</p>}
        </div>
        <div>
          <label htmlFor="intake" className="mb-1 block text-sm font-medium text-slate-700">
            Preferred intake
          </label>
          <select
            id="intake"
            className="w-full rounded-xl border border-edept-light-gray bg-white px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
            defaultValue=""
            {...register('intake')}
          >
            <option value="" disabled>
              Select an intake
            </option>
            {intakeOptions.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          {errors.intake && <p className="mt-1 text-sm text-edept-red">{errors.intake.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Anything you&apos;d like us to know? (optional)
        </label>
        <textarea
          id="message"
          rows={3}
          className="w-full rounded-xl border border-edept-light-gray px-4 py-3 text-base focus:border-edept-dark focus:outline-none focus:ring-2 focus:ring-edept-dark/20"
          {...register('message')}
        />
      </div>

      {serverError && <p className="text-sm text-edept-red">{serverError}</p>}

      <button
        type="submit"
        disabled={submitState === 'submitting'}
        className="w-full rounded-xl bg-edept-orange px-6 py-3.5 text-base font-semibold text-white shadow-card transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitState === 'submitting' ? 'Submitting…' : 'Request a Callback'}
      </button>

      <p className="text-center text-xs text-slate-400">
        By submitting, you agree to be contacted by edept about this program.
      </p>
    </form>
  );
}
