import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_NAME } from '../constants/brand';

export function NotFoundPage() {
  return (
    <div className="paper-grain flex min-h-screen flex-col justify-between bg-[var(--paper)] px-6 py-10 text-[var(--ink)] sm:px-10">
      <header className="mx-auto flex w-full max-w-[1320px] items-center justify-between border-b border-[var(--ink-border)] pb-4">
        <Link to="/" className="font-display text-3xl text-[var(--ink)]">
          {BRAND_NAME}
        </Link>
        <span className="font-mono-label text-xs tracking-[0.14em] text-[var(--ink-soft)] uppercase">
          Error 404
        </span>
      </header>

      <main className="mx-auto w-full max-w-[1320px] py-16">
        <p className="font-mono-label text-xs tracking-[0.14em] text-[#FF4F2B] uppercase">
          Route not found
        </p>
        <h1 className="font-display mt-4 max-w-2xl text-5xl leading-[1.04] text-[var(--ink)] sm:text-7xl">
          This page isn&apos;t in the <span className="italic">survey flow.</span>
        </h1>
        <p className="mt-5 max-w-md text-base text-[var(--ink-muted)]">
          Check the address or jump back to the landing studio or directly into the live builder.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 border border-[var(--ink-border)] bg-[var(--paper-card)] px-5 py-3 text-sm font-medium text-[var(--ink)] shadow-[4px_4px_0_var(--shadow-hard)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </Link>

          <Link
            to="/app"
            className="inline-flex items-center gap-2 border border-[var(--ink-border)] bg-[#FF4F2B] px-5 py-3 text-sm font-semibold text-[#FFFDF8] shadow-[4px_4px_0_var(--shadow-hard)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <span>Open the builder</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-[1320px] border-t border-[var(--ink-border)] pt-4 font-mono-label text-xs text-[var(--ink-soft)]">
        {BRAND_NAME} · Routes: / and /app
      </footer>
    </div>
  );
}

export default NotFoundPage;
