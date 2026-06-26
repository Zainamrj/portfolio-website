import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Zaina Meraj" },
      { name: "description", content: "About Zaina Meraj — Computer Science student at City, University of London, with interests in AI, ML, data science and software development." },
      { property: "og:title", content: "About — Zaina Meraj" },
      { property: "og:description", content: "Computer Science student, software developer, London." },
    ],
  }),
  component: About,
});

const skills = {
  Languages: ["Java", "Python", "SQL", "JavaScript", "HTML/CSS"],
  "Frameworks & Tools": ["React", "Git", "AWS", "MySQL", "Bootstrap"],
  Focus: ["Software Development", "Cloud Computing", "Data Analysis", "Web Development"],
};

const certs = [
  {
    t: "Python Programming for Data Science: Introduction",
    o: "University of Oxford",
    d: "Dec 2025",
    url: "https://certificates.conted.ox.ac.uk/5cb8f171-31a1-491f-84b1-40a3922c674c#acc.EntYl03S",
  },
  {
    t: "McKinsey.org Forward Program",
    o: "McKinsey & Company",
    d: "Oct – Dec 2025",
    url: "https://www.credly.com/badges/86d98eb4-8a92-404c-8797-7fdaa1f3ac1f/public_url",
  },
  {
    t: "AWS Academy Cloud Foundations — AWS Trained (CCP Mock Exam, 85+)",
    o: "City, University of London",
    d: "Jun 2025",
    url: "https://www.credly.com/badges/7d71a124-9b55-4472-a2f5-dbe289b1bb7a/print",
  },
];

function About() {
  return (
    <section className="mx-auto max-w-4xl px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">About</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">
        A curious builder, <em className="not-italic text-gradient">always learning.</em>
      </h1>

      <div className="mt-10 grid gap-10 md:grid-cols-[2fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a Computer Science student at <span className="text-foreground">City, University of London</span>,
            graduating in 2027. My world sits at the intersection of <span className="text-foreground">software
            engineering, cloud, and data</span> — and I love the part where ideas finally start working.
          </p>
          <p>
            Right now I'm a part-time Junior Developer at Mash Techsol, where I help cut load times,
            craft responsive interfaces, and turn ambiguous requirements into clear features. Earlier
            this year I interned at MAES Power & Energy in Dammam, working on a customised energy
            management system end-to-end.
          </p>
          <p>
            Outside the classroom I compete in hackathons (Encode 2024), lead team projects
            (IN2033 Java client application — Project Manager & lead programmer), earn certifications
            (AWS Academy Cloud Foundations, Oxford's Python for Data Science, McKinsey Forward), and ship small things
            that try to be a little better than they need to be.
          </p>
        </div>

        <aside className="surface-card h-fit rounded-3xl p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Quick facts</div>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="text-muted-foreground">Based in</dt><dd>London, UK</dd></div>
            <div><dt className="text-muted-foreground">Studying</dt><dd>BSc Computer Science, City U.</dd></div>
            <div><dt className="text-muted-foreground">Graduating</dt><dd>May 2027</dd></div>
            <div><dt className="text-muted-foreground">Email</dt><dd><a className="hover:text-foreground" href="mailto:zainaa.mrj@gmail.com">zainaa.mrj@gmail.com</a></dd></div>
            <div>
              <dt className="text-muted-foreground">CV</dt>
              <dd>
                <a href="/Zaina-Meraj-CV.pdf" target="_blank" rel="noreferrer" className="hover:text-foreground underline underline-offset-2">
                  Download PDF
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <h2 className="mt-20 font-display text-3xl">Tech stack</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="surface-card rounded-2xl p-5">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{group}</div>
            <ul className="mt-3 flex flex-wrap gap-2">
              {items.map(s => (
                <li key={s} className="rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mt-20 font-display text-3xl">Certifications</h2>
      <div className="mt-6 space-y-3">
        {certs.map(c => (
          <a
            key={c.t}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="surface-card group flex flex-col gap-1 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between transition hover:-translate-y-0.5 hover:border-primary/40 border border-transparent"
          >
            <div>
              <div className="font-medium flex items-center gap-2">
                {c.t}
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
              </div>
              <div className="text-sm text-muted-foreground">{c.o}</div>
            </div>
            <div className="font-mono text-xs text-muted-foreground shrink-0">{c.d}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
