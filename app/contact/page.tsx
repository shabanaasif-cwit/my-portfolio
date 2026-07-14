import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Portfolio | Contact",
  description: "Contact page styled like a modern portfolio with direct links and a clear message form.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="space-y-6 border-b border-[var(--surface-strong)] pb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--foreground)]/70">Get in touch</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Let’s work together on your next web project.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--foreground)]/70">
            Ready to make your digital presence stronger? Reach out for freelance, contract, or full-time opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.95fr_0.9fr]">
          <div className="rounded-[2rem] border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">Contact</p>
                <h2 className="mt-4 text-2xl font-semibold text-[var(--foreground)]">Email & social</h2>
              </div>
              <div className="space-y-4 text-[var(--foreground)]/80">
                <p>
                  <span className="font-semibold text-[var(--foreground)]">Email:</span> shabanaasif926@gmail.com                </p>
                <p>
                  <span className="font-semibold text-[var(--foreground)]">LinkedIn:</span> linkedin.com/in/yourprofile
                </p>
                <p>
                  <span className="font-semibold text-[var(--foreground)]">WhatsApp:</span> +92 300 0000000
                </p>
                <p>
                  <span className="font-semibold text-[var(--foreground)]">Location:</span> Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
            <form className="space-y-6">
              <label className="block">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]/70">Name</span>
                <input
                  className="mt-3 w-full rounded-3xl border border-[var(--surface-strong)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--surface)]"
                  placeholder="Your name"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]/70">Email</span>
                <input
                  className="mt-3 w-full rounded-3xl border border-[var(--surface-strong)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--surface)]"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--foreground)]/70">Message</span>
                <textarea
                  className="mt-3 h-40 w-full rounded-3xl border border-[var(--surface-strong)] bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] outline-none transition focus:border-[var(--foreground)] focus:ring-2 focus:ring-[var(--surface)]"
                  placeholder="Tell me about your project"
                />
              </label>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-full bg-[var(--foreground)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--background)] transition hover:bg-[var(--surface-strong)]"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
