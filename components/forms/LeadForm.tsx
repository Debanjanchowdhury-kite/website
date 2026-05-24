'use client';

import { useState, type FormEvent } from 'react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function LeadForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrors({});

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const nextErrors: Record<string, string> = {};
    if (!data.name || String(data.name).trim().length < 2) nextErrors.name = 'Please share your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(data.email || '')))
      nextErrors.email = 'A valid work email keeps the loop tight.';
    if (!data.company) nextErrors.company = 'Company helps us route to the right partner.';
    if (!data.brief || String(data.brief).trim().length < 12)
      nextErrors.brief = 'A sentence or two on what you are exploring.';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus('idle');
      return;
    }

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Network');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-ink-100 bg-white p-8"
      >
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Received</p>
        <p className="mt-3 font-display text-2xl text-ink-900">
          Thanks — a partner will respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-2xl border border-ink-100 bg-white p-8"
    >
      <Field label="Full name" name="name" autoComplete="name" required error={errors.name} />
      <Field
        label="Work email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        error={errors.email}
      />
      <Field label="Company" name="company" autoComplete="organization" required error={errors.company} />
      <Field
        label="Phone (optional)"
        name="phone"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
      />
      <Field
        label="What are you exploring?"
        name="brief"
        as="textarea"
        rows={4}
        required
        error={errors.brief}
      />

      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-accent disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Send brief'}
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>

      {status === 'error' && (
        <p role="alert" className="text-sm text-accent-ink">
          Something went sideways. Email us at hello@northbound.studio.
        </p>
      )}
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  as?: 'input' | 'textarea';
  required?: boolean;
  rows?: number;
  inputMode?: 'text' | 'email' | 'tel' | 'numeric' | 'url';
  autoComplete?: string;
  error?: string;
};

function Field({
  label,
  name,
  type = 'text',
  as = 'input',
  required,
  rows = 3,
  inputMode,
  autoComplete,
  error,
}: FieldProps) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const baseClass =
    'peer w-full rounded-lg border bg-ink-50 px-4 py-3 text-base text-ink-900 outline-none transition-colors placeholder:text-transparent focus:border-ink-900 focus:bg-white';
  const borderClass = error ? 'border-accent-ink' : 'border-ink-100';

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink-900">
        {label}
        {required && <span aria-hidden className="ml-1 text-accent">*</span>}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseClass} ${borderClass} resize-y`}
          placeholder={label}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          inputMode={inputMode}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${baseClass} ${borderClass}`}
          placeholder={label}
        />
      )}
      {error && (
        <p id={errorId} role="alert" className="text-sm text-accent-ink">
          {error}
        </p>
      )}
    </div>
  );
}
