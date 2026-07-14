import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Portfolio | Skills",
  description: "An updated skills page with modern cards and categorized expertise.",
};

const skillGroups = [
  {
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "FastAPI", "MongoDB", "PostgreSQL", "JWT", "REST API", "WebSockets"],
  },
  {
    title: "Tools & Workflow",
    items: ["Git", "GitHub", "MySQL", "Postman", "Visual Studio Code"],
  },
];

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] antialiased">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-6 py-16 sm:px-8">
        <div className="space-y-6 border-b border-[var(--surface-strong)] pb-10">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--foreground)]/70">My skills</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Skills built for modern web development.
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--foreground)]/70">
            A clean skills section that highlights your technical strengths, tools, and platform knowledge.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-[2rem] border border-[var(--surface-strong)] bg-[var(--surface)] p-8 shadow-[0_15px_30px_-22px_rgba(15,23,42,0.25)]">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--foreground)]/70">{group.title}</p>
              <div className="mt-6 space-y-3">
                {group.items.map((skill) => (
                  <div key={skill} className="rounded-3xl bg-[var(--surface-strong)] px-4 py-3 text-[var(--foreground)] shadow-[0_15px_30px_-22px_rgba(15,23,42,0.15)]">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
