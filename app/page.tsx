import SiteHeader from "./components/SiteHeader";

export const metadata = {
  title: "Modern Portfolio",
  description: "A polished portfolio homepage with clear sections, modern UI, and quick access cards.",
};

const quickLinks = [
  {
    title: "Skills",
    description: "Explore my core technical and design strengths.",
    href: "/skills",
  },
  {
    title: "Experience",
    description: "View my professional roles and achievements.",
    href: "/work",
  },
  {
    title: "Portfolio",
    description: "See work that showcases modern web solutions.",
    href: "/work",
  },
  {
    title: "Contact",
    description: "Reach out for collaborations, freelance, or hire requests.",
    href: "/contact",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
      <SiteHeader />
      <main className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center px-6 py-8 sm:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.12),_transparent_35%),linear-gradient(180deg,var(--surface)_0%,var(--background)_70%)]" />
        <div className="relative z-10 flex w-full flex-col items-center text-center animate-fade-in-up">
          <div className="rounded-full border border-[var(--surface-strong)] bg-[var(--surface)]/90 px-5 py-2 text-sm uppercase tracking-[0.24em] text-[var(--foreground)] shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
            Reliable AI · Scalable Growth · Intelligent Technology
          </div>
          <h1 className="mt-10 max-w-4xl text-5xl font-semibold tracking-tight text-[var(--foreground)] sm:text-6xl lg:text-7xl">
            FULL STACK DEVELOPER
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-[var(--foreground)]/80 sm:text-xl">
            I build modern web applications with a focus on user experience and performance.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--background)] transition hover:bg-[var(--surface-strong)]"
            >
              Get in Touch
            </a>
            <a
              href="/work"
              className="inline-flex items-center justify-center rounded-full border border-[var(--surface-strong)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--foreground)] transition hover:bg-[var(--surface)]"
            >
              View Work
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
