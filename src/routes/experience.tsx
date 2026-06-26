import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Zaina Meraj" },
      { name: "description", content: "Professional experience of Zaina Meraj — Junior Software Developer at Mash Techsol, intern at MAES Power & Energy, Encode hackathon participant." },
      { property: "og:title", content: "Experience — Zaina Meraj" },
      { property: "og:description", content: "Roles, internships and hackathons." },
    ],
  }),
  component: Experience,
});

const roles = [
  {
    title: "Junior Software Developer (Part-time)",
    org: "Mash Techsol",
    where: "Remote",
    when: "Jan 2025 — Present",
    stack: ["React", "HTML/CSS", "JavaScript", "AWS CloudFront", "Git"],
    bullets: [
      "Collaborated with cross-functional teams to translate user needs into shipped features, keeping work tightly aligned with business goals.",
      "Cut page load from 4.2s to 1.1s with code splitting, lazy loading, and AWS CloudFront.",
      "Built responsive web features in HTML, CSS, and JavaScript with cross-browser and mobile-first reliability.",
    ],
  },
  {
    title: "Software Development Intern",
    org: "MAES Power and Energy",
    where: "Dammam, Saudi Arabia",
    when: "Jul 2025 — Sep 2025",
    stack: ["Python", "SQL", "Agile/Scrum", "Git"],
    bullets: [
      "Worked across the full SDLC of a customised Energy Management System — gathering requirements through iterative client feedback.",
      "Debugged and refactored backend modules, improving reliability and reducing error frequency.",
      "Delivered iterative improvements with the team using Agile principles.",
    ],
  },
  {
    title: "Encode Hackathon 2024 — Participant",
    org: "Shoreditch Exchange",
    where: "London, UK",
    when: "Oct 2024",
    stack: ["Blockchain", "Solidity", "Web3"],
    bullets: [
      "Designed and shipped 2 blockchain-based projects in 48 hours against 100+ participants.",
      "Drove execution independently in a high-pressure, fast-paced environment.",
    ],
  },
];

function Experience() {
  return (
    <section className="mx-auto max-w-4xl px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Experience</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">
        A short <em className="not-italic text-gradient">timeline</em> so far.
      </h1>

      <ol className="relative mt-14 border-l border-border/60 pl-8">
        {roles.map((r) => (
          <li key={r.title} className="relative mb-12">
            <span className="absolute -left-[37px] mt-2 grid h-4 w-4 place-items-center rounded-full bg-background">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_12px_var(--glow)]" />
            </span>
            <div className="surface-card rounded-2xl p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-2xl">{r.title}</h2>
                <span className="font-mono text-xs text-muted-foreground">{r.when}</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                <span className="text-foreground">{r.org}</span> · {r.where}
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {r.bullets.map(b => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.stack.map(s => (
                  <span key={s} className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 font-mono text-xs text-primary">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 surface-card rounded-2xl p-6">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Education</div>
        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-2xl">BSc Computer Science</h3>
            <div className="text-sm text-muted-foreground">City, University of London</div>
          </div>
          <span className="font-mono text-xs text-muted-foreground">Expected May 2027</span>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Relevant modules: Data Structures, Algorithms, Databases, Machine Learning, Operating Systems.
        </p>
      </div>
    </section>
  );
}
