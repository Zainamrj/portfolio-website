import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-gradient">404</h1>
        <p className="mt-4 text-muted-foreground">This page drifted into the void.</p>
        <Link to="/" className="mt-6 inline-block rounded-full border border-border px-5 py-2 text-sm hover:bg-secondary">
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl">Something went wrong</h1>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full bg-primary px-5 py-2 text-primary-foreground"
        >Try again</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Zaina Meraj — Software Developer" },
      { name: "description", content: "Portfolio of Zaina Meraj, Computer Science student & software developer building thoughtful web experiences in London." },
      { property: "og:title", content: "Zaina Meraj — Software Developer" },
      { property: "og:description", content: "Computer Science student at City, University of London. Building in React, AWS, Python." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

function Nav() {
  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2 px-4 w-full max-w-5xl">
      <nav className="surface-card flex items-center justify-between rounded-full px-5 py-2.5">
        <Link to="/" className="flex items-center gap-2 font-display text-lg">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-medium">Z</span>
          <span className="hidden sm:inline">Zaina <span className="text-muted-foreground">Meraj</span></span>
        </Link>
        <ul className="flex items-center gap-1 text-sm">
          {navLinks.map(l => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="rounded-full px-3 py-1.5 text-muted-foreground transition hover:text-foreground hover:bg-secondary/60"
                activeProps={{ className: "rounded-full px-3 py-1.5 text-foreground bg-secondary" }}
                activeOptions={{ exact: true }}
              >{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-32 border-t border-border/40 py-10 text-center text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Zaina Meraj · Designed & built with care in London</p>
      <div className="mt-3 flex justify-center gap-4 text-xs">
        <a href="https://github.com/Zainamrj" target="_blank" rel="noreferrer" className="hover:text-foreground transition">GitHub</a>
        <a href="https://www.linkedin.com/in/zaina-meraj-933903249/" target="_blank" rel="noreferrer" className="hover:text-foreground transition">LinkedIn</a>
        <a href="/Zaina-Meraj-CV.pdf" target="_blank" rel="noreferrer" className="hover:text-foreground transition">CV</a>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen">
        <div className="starfield pointer-events-none fixed inset-0 -z-10" />
        <Nav />
        <main className="pt-28">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
