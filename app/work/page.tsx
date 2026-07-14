import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Portfolio | Experience",
  description: "Professional work experience styled like a modern developer portfolio.",
};

const experience = [
  {
    role: "Software Engineer Intern",
    company: "Clear Wave Information Technology",
    period: "Jan 2026 — July 2026",
    location: "Pakistan",
    highlights: [
      "Built responsive client-facing web applications using React and Tailwind CSS.",
      "Implemented design revisions and performance improvements across multiple project releases.",
      "Worked closely with stakeholders to translate requirements into polished digital experiences.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "NESPAK",
    period: "Nov 2022 — Dec 2022",
    location: "Pakistan",
    highlights: [
      "Developed web-based engineering tools and internal dashboards using modern front-end frameworks.",
      "Improved user interaction and data presentation for project management workflows.",
      "Collaborated with cross-functional teams to deliver reliable solutions aligned with business requirements.",
    ],
  },
];

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="space-y-6 border-b border-[var(--surface-strong)] pb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--foreground)]/70">Professional experience</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Experience shaped by real projects.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--foreground)]/70">
            A curated work history with clear role details, timelines, and achievements for each position.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {experience.map((item) => (
            <article key={item.company} className="rounded-[2rem] border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">{item.company}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-[var(--foreground)]">{item.role}</h2>
                </div>
                <div className="text-sm text-[var(--foreground)]/70">
                  <p>{item.period}</p>
                  <p>{item.location}</p>
                </div>
              </div>
              <div className="mt-6 rounded-3xl bg-[var(--surface-strong)] p-6 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.15)]">
                <ul className="space-y-4 text-[var(--foreground)]/80">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 leading-7">
                      <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-[var(--foreground)]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
