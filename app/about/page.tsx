import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Portfolio | About",
  description: "Learn more about the skills and experience behind this portfolio.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-6 py-16 sm:px-8">
        <div className="space-y-6 border-b border-[var(--surface-strong)] pb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--foreground)]/70">About</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            A modern portfolio built for your next opportunity.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--foreground)]/70">
            I help brands and companies transform ideas into engaging digital products. My work blends elegant visual systems with reliable front-end architecture, creating polished outcomes for websites, dashboards, and user experiences.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">What I do</p>
            <ul className="mt-6 space-y-4 text-[var(--foreground)]/80">
              <li className="flex gap-3 text-base leading-7">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[var(--foreground)]"></span>
                Build fast, accessible websites with polished front-end design.
              </li>
              <li className="flex gap-3 text-base leading-7">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[var(--foreground)]"></span>
                Craft interfaces with clear hierarchy, motion, and refined typography.
              </li>
              <li className="flex gap-3 text-base leading-7">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-[var(--foreground)]"></span>
                Collaborate on product strategy, branding, and launch-ready execution.
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
            <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">Fast facts</p>
            <div className="mt-6 grid gap-4 text-[var(--foreground)]/80 sm:grid-cols-2">
              <div className="rounded-3xl bg-[var(--surface-strong)] p-5">
                <p className="text-2xl font-semibold text-[var(--foreground)]">8+</p>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">Years experience</p>
              </div>
              <div className="rounded-3xl bg-[var(--surface-strong)] p-5">
                <p className="text-2xl font-semibold text-[var(--foreground)]">15+</p>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">Projects launched</p>
              </div>
              <div className="rounded-3xl bg-[var(--surface-strong)] p-5">
                <p className="text-2xl font-semibold text-[var(--foreground)]">Team-friendly</p>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">Design and dev collaboration</p>
              </div>
              <div className="rounded-3xl bg-[var(--surface-strong)] p-5">
                <p className="text-2xl font-semibold text-[var(--foreground)]">Performance</p>
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">SEO and page speed optimized</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
