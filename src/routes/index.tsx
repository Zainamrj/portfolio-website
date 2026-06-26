import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Mail, FileText } from "lucide-react";

export const Route = createFileRoute("/")(({
  head: () => ({
    meta: [
      { title: "Zaina Meraj — Software Developer" },
      { name: "description", content: "Computer Science student & software developer turning ideas into code. React, AWS, Python." },
      { property: "og:title", content: "Zaina Meraj — Software Developer" },
      { property: "og:description", content: "Portfolio of a London-based CS student building thoughtful web experiences." },
    ],
  }),
  component: Home,
}));

function Home() {
  return (
    <section className="relative mx-auto max-w-5xl px-6">
      <div
        className="absolute inset-x-0 -top-20 -z-10 h-[600px] blur-3xl"
        style={{ background: "var(--gradient-hero)" }}
      />

      <div className="flex flex-col items-start gap-6 pt-16 sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_currentColor]" />
          Available for summer 2026 internships
        </span>

        <h1 className="font-display text-5xl leading-[1.05] sm:text-7xl md:text-8xl">
          Turning <em className="not-italic text-gradient">ideas</em>
          <br />into <em className="not-italic text-gradient">code.</em>
        </h1>

        <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
          Hi, I'm <span className="text-foreground">Zaina</span> — a Computer Science student at
          City, University of London, building in React, AWS, and Python. I care about
          performance, polish, and the people who use the things I make.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground glow-ring transition hover:scale-[1.02]"
          >
            See my work
            <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-secondary"
          >
            Get in touch
          </Link>
          <a
            href="/Zaina-Meraj-CV.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-5 py-2.5 text-sm font-medium backdrop-blur transition hover:bg-secondary"
          >
            <FileText className="h-4 w-4" />
            View CV
          </a>
          <div className="ml-2 flex items-center gap-2 text-muted-foreground">
            <a href="https://github.com/Zainamrj" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground"><Github className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/in/zaina-meraj-933903249/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground"><Linkedin className="h-4 w-4" /></a>
            <a href="mailto:zainaa.mrj@gmail.com" aria-label="Email" className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground"><Mail className="h-4 w-4" /></a>
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div className="mt-24 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { k: "4.2s → 1.1s", v: "Load time optimised" },
          { k: "85+", v: "AWS mock exam score" },
          { k: "100+", v: "Hackathon competitors" },
          { k: "2027", v: "BSc Computer Science" },
        ].map(s => (
          <div key={s.v} className="surface-card rounded-2xl p-5">
            <div className="font-display text-2xl text-gradient">{s.k}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
          </div>
        ))}
      </div>

      {/* Currently */}
      <div className="mt-20 grid gap-4 md:grid-cols-3">
        <div className="surface-card rounded-3xl p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Currently</div>
          <p className="mt-3 font-display text-xl">Junior Software Developer at Mash Techsol</p>
          <p className="mt-2 text-sm text-muted-foreground">Shipping responsive web features and shaving seconds off load times.</p>
        </div>
        <div className="surface-card rounded-3xl p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Learning</div>
          <p className="mt-3 font-display text-xl">Python for Data Science · Oxford</p>
          <p className="mt-2 text-sm text-muted-foreground">NumPy, Pandas, Matplotlib — building strong data foundations.</p>
        </div>
        <div className="surface-card rounded-3xl p-6">
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Exploring</div>
          <p className="mt-3 font-display text-xl">AI & Cloud</p>
          <p className="mt-2 text-sm text-muted-foreground">AWS Academy Cloud Foundations and exploring cloud architecture and AI applications.</p>
        </div>
      </div>
    </section>
  );
}
