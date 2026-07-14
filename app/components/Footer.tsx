export default function Footer() {
  return (
    <footer className="border-t border-[var(--surface-strong)] bg-[var(--surface)] px-6 py-10 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--foreground)]/70">Get in touch</p>
          <p className="text-lg font-semibold text-[var(--foreground)]">Ready to work together on your next project?</p>
          <p className="text-[var(--foreground)]/70">
            Email me at{' '}
            <a href="mailto:hello@example.com" className="text-[var(--foreground)] font-semibold hover:text-[var(--foreground)]/90">
              shabanaasif926@gmail.com
            </a>
          </p>
        </div>

        <div className="grid gap-4 text-sm text-[var(--foreground)]/70 sm:grid-cols-2 md:auto-cols-max md:grid-flow-col">
          <div>
            <p className="font-semibold text-[var(--foreground)]">Location</p>
            <p>Lahore, Pakistan</p>
          </div>
          <div>
            <p className="font-semibold text-[var(--foreground)]">Follow</p>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-[var(--foreground)]/70">
              <a
                href="https://github.com"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-strong)] bg-[var(--background)] text-[var(--foreground)] transition hover:border-[var(--foreground)]/20 hover:text-[var(--foreground)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 0.297c-6.627 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.809 1.305 3.495.998.108-.775.418-1.305.76-1.605-2.665-.305-5.467-1.332-5.467-5.931 0-1.31.467-2.381 1.235-3.221-.124-.303-.535-1.526.115-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.655 1.65.245 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.805 5.625-5.475 5.92.43.37.815 1.096.815 2.21 0 1.596-.015 2.88-.015 3.28 0 .32.21.695.825.575 4.77-1.585 8.205-6.082 8.205-11.385 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-strong)] bg-[var(--background)] text-[var(--foreground)] transition hover:border-[var(--foreground)]/20 hover:text-[var(--foreground)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.25 24h4.5V7.98h-4.5V24zm7.5-16.02h4.314v2.17h.062c.602-1.14 2.07-2.34 4.266-2.34 4.56 0 5.404 2.999 5.404 6.897V24h-4.5v-6.995c0-1.668-.032-3.815-2.325-3.815-2.328 0-2.685 1.82-2.685 3.703V24h-4.5V7.98z" />
                </svg>
              </a>
              <a
                href="https://wa.me"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-strong)] bg-[var(--background)] text-[var(--foreground)] transition hover:border-[var(--foreground)]/20 hover:text-[var(--foreground)]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.95 11.95 0 0012 0C5.372 0 0 5.373 0 12a11.95 11.95 0 002.12 6.62L0 24l5.52-2.18A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12 0-3.2-1.24-6.2-3.48-8.52zM12 21.7c-1.78 0-3.5-.46-5.02-1.33l-.36-.21-3.28 1.3 1.32-3.2-.23-.36A9.58 9.58 0 012.4 12c0-5.3 4.3-9.6 9.6-9.6 2.56 0 4.96.99 6.77 2.8a9.53 9.53 0 012.8 6.77c0 5.3-4.3 9.6-9.6 9.6zm5.25-7.84c-.23-.12-1.35-.66-1.56-.74-.21-.08-.36-.12-.52.12-.16.23-.62.74-.76.89-.14.16-.28.18-.52.06-.23-.12-.97-.36-1.85-1.14-.68-.61-1.14-1.36-1.28-1.59-.14-.23-.02-.35.1-.47.1-.1.23-.28.35-.42.12-.14.16-.23.24-.38.08-.16.04-.29-.02-.4-.06-.12-.52-1.25-.72-1.71-.19-.46-.39-.4-.52-.4-.14 0-.29 0-.45 0-.16 0-.42.06-.64.29-.23.23-.9.87-.9 2.13 0 1.26.92 2.48 1.05 2.64.14.16 1.82 2.78 4.44 3.9 1.54.66 1.81.7 2.45.58.64-.12 1.35-.54 1.55-1.06.21-.52.21-.97.14-1.06-.06-.08-.23-.12-.48-.23z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-[var(--surface-strong)] pt-6 text-center text-sm text-[var(--foreground)]/70">
        © 2026 Shabana Asif. All rights are reserved.
      </div>
    </footer>
  );
}
