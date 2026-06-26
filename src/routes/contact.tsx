import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Zaina Meraj" },
      { name: "description", content: "Get in touch with Zaina Meraj — email, LinkedIn, and GitHub. Based in London, open to internships and collaborations." },
      { property: "og:title", content: "Contact — Zaina Meraj" },
      { property: "og:description", content: "Let's build something together." },
    ],
  }),
  component: Contact,
});

const channels = [
  { icon: Mail, label: "Email", value: "zainaa.mrj@gmail.com", href: "mailto:zainaa.mrj@gmail.com" },
  { icon: Linkedin, label: "LinkedIn", value: "Zaina Meraj", href: "https://www.linkedin.com" },
  { icon: Github, label: "GitHub", value: "@zainameraj", href: "https://github.com" },
  { icon: Phone, label: "Phone", value: "+44 7438 873562", href: "tel:+447438873562" },
  { icon: MapPin, label: "Based in", value: "London, UK" },
];

function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-6">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Contact</p>
      <h1 className="mt-4 font-display text-5xl sm:text-6xl">
        Let's <em className="not-italic text-gradient">build</em> something.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        I'm open to internships, collaborations, and the occasional good-natured nerdy chat.
        The fastest way to reach me is email — I usually reply within a day.
      </p>

      <div className="mt-10 grid gap-3 sm:grid-cols-2">
        {channels.map(c => {
          const Inner = (
            <div className="surface-card flex h-full items-start gap-4 rounded-2xl p-5 transition group-hover:-translate-y-0.5">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="mt-1 truncate font-medium">{c.value}</div>
              </div>
              {c.href && <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:rotate-45 group-hover:text-foreground" />}
            </div>
          );
          return c.href ? (
            <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group">{Inner}</a>
          ) : (
            <div key={c.label} className="group">{Inner}</div>
          );
        })}
      </div>

      <div className="mt-14 surface-card rounded-3xl p-8 text-center">
        <h2 className="font-display text-2xl">Prefer email?</h2>
        <p className="mt-2 text-muted-foreground">Drop me a line and I'll get back to you soon.</p>
        <a
          href="mailto:zainaa.mrj@gmail.com"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground glow-ring transition hover:scale-[1.02]"
        >
          <Mail className="h-4 w-4" /> zainaa.mrj@gmail.com
        </a>
      </div>
    </section>
  );
}
