'use client';

import { useState } from 'react';
import { SITE } from '@/lib/site';

// Sends via Web3Forms (free, no backend) when NEXT_PUBLIC_WEB3FORMS_KEY is set.
// Without a key, it opens the visitor's email app with the message prefilled.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = 'idle' | 'sending' | 'sent' | 'error';

const field =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const type = String(data.get('type') ?? '');
    const message = String(data.get('message') ?? '').trim();

    if (!ACCESS_KEY) {
      const body = `Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\n${message}`;
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Project enquiry from ${name}`,
          from_name: 'Freelance website',
          name,
          email,
          project_type: type,
          message,
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success) throw new Error(json?.message ?? 'Request failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-accent/40 bg-accent/10 p-8 text-center">
        <p className="text-lg font-semibold">Thanks, your message is on its way.</p>
        <p className="mt-2 text-muted">I usually reply within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" aria-label="Project enquiry">
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="text-muted">Your name</span>
          <input name="name" required maxLength={80} autoComplete="name" className={field} placeholder="Jane Doe" />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="text-muted">Email</span>
          <input name="email" type="email" required maxLength={120} autoComplete="email" className={field} placeholder="you@company.com" />
        </label>
      </div>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">What do you need?</span>
        <select name="type" className={field} defaultValue="Business website">
          <option>Business website</option>
          <option>Web app / admin panel</option>
          <option>AI integration</option>
          <option>Backend / API</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="grid gap-1.5 text-sm">
        <span className="text-muted">Project details</span>
        <textarea name="message" required minLength={10} maxLength={3000} rows={5} className={field} placeholder="A few lines about your business, what you need and your timeline." />
      </label>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-1 inline-flex h-12 items-center justify-center rounded-full bg-accent-strong px-6 font-medium text-white transition hover:bg-accent disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'error' && (
        <p role="alert" className="text-sm text-red-300">
          Something went wrong. Please email me at{' '}
          <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a> or message me on WhatsApp.
        </p>
      )}
    </form>
  );
}
