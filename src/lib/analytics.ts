/** Fire a client-side GA4 event, e.g. on lead form submission. No-op if GA is not configured. */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.('event', eventName, params);
}
