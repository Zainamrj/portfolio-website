import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Zaina Meraj" },
      { name: "description", content: "Selected projects by Zaina Meraj — a 2D Java game, an R-based Uber NCR dashboard, and a personal portfolio." },
      { property: "og:title", content: "Projects — Zaina Meraj" },
      { property: "og:description", content: "A handful of things I've built." },
    ],
  }),
  component: Projects,
});

const projects = [
  {
    title: "IN2033 Team Project — Java Client Application",
    year: "Jan – May 2026",
    tag: "Team · Java",
    stack: ["Java", "OOP", "Agile/Scrum", "Git"],
    blurb:
      "Led a team of 7 as Project Manager across the full SDLC, coordinating sprints, managing risk, and driving two deliverable submissions. Designed and implemented core Java features for a client application as lead programmer.",
    href: "https://github.com/yb278/IN2033_Project_Binder",
    accent: "from-emerald-500/30 to-teal-400/20",
  },
  {
    title: "Uber NCR Ride Booking Dashboard",
    year: "2025",
    tag: "Data Analysis",
    stack: ["R", "ggplot2", "flexdashboard", "dplyr"],
    blurb:
      "Cleaned 150,000 NCR ride bookings and shipped a multi-page flexdashboard with 12 visualisations covering booking status, demand heatmaps, revenue trends, and cancellations.",
    accent: "from-primary/30 to-accent/20",
  },
  {
    title: "zainameraj.com",
    year: "Sep 2025",
    tag: "Web",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    blurb:
      "A responsive personal portfolio designed and built from scratch. Smooth scrolling, Flexbox layouts, and mobile-first polish.",
    href: "https://zainameraj.com",
    accent: "from-fuchsia-500/30 to-rose-400/20",
  },
  {
    title: "2D Java Game",
    year: "Dec 2024 — Apr 2025",
    tag: "Game · OOP",
    stack: ["Java", "OOP", "CityEngine Physics"],
    blurb:
      "A tile-based 2D platformer with 3 levels, hearts, enemies and collectibles. Built with OOP and the CityEngine physics library. Final grade: 85%.",
    accent: "from-indigo-500/30 to-primary/20",
  },
];

function Projects() {
  return (
    <section className="mx-auto max-w-5xl px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Projects</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">
        Things I've <em className="not-italic text-gradient">built</em>.
      </h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        A small, honest selection — coursework, hackathon hustle, and the occasional weekend rabbit hole.
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <a
            key={p.title}
            href={p.href ?? "#"}
            target={p.href ? "_blank" : undefined}
            rel="noreferrer"
            className={`group relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1 surface-card ${i === 0 ? "md:col-span-2" : ""}`}
          >
            <div className={`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br ${p.accent} blur-3xl`} />
            <div className="relative">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded-full border border-border/60 bg-secondary/40 px-2.5 py-0.5 text-muted-foreground">{p.tag}</span>
                <span className="font-mono text-muted-foreground">{p.year}</span>
              </div>
              <h2 className="mt-5 font-display text-3xl">
                {p.title}
                {p.href && (
                  <ArrowUpRight className="ml-1 inline h-5 w-5 text-muted-foreground transition group-hover:rotate-45 group-hover:text-foreground" />
                )}
              </h2>
              <p className="mt-3 max-w-prose text-muted-foreground">{p.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.stack.map(s => (
                  <li key={s} className="rounded-full bg-secondary/60 px-2.5 py-0.5 font-mono text-xs">{s}</li>
                ))}
              </ul>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
