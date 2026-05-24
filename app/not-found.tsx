import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="bg-ink-50 pb-section pt-[calc(var(--header-h)+4rem)]">
      <div className="container text-center">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">404</p>
        <h1 className="mt-3 font-display text-display-xl text-ink-900">
          That page took a wrong turn.
        </h1>
        <p className="mx-auto mt-6 max-w-measure text-ink-700">
          The page you&apos;re looking for isn&apos;t here. Head back to the homepage or browse our
          services.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-white"
          >
            Back to home
          </Link>
          <Link
            href="/services"
            className="rounded-full border border-ink-900 px-6 py-3 text-sm font-medium text-ink-900"
          >
            See services
          </Link>
        </div>
      </div>
    </section>
  );
}
