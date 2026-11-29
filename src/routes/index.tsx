import { createFileRoute } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { contact, projects, skills } from "@/content/portfolio";
import { HeroCircuit, ProjectVisual } from "@/components/portfolio/visuals";
import bikeHudHero from "@/assets/bike-hud-hero.jpg";

const TITLE = "Harish S — ECE Student, Embedded Systems & Applied AI";
const DESC = "Portfolio of Harish S, ECE student at Kongu Engineering College building embedded systems, agricultural robotics and practical AI projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [["About", "#about"], ["Projects", "#projects"], ["Skills", "#skills"], ["Contact", "#contact"]];
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const btnPrimary = `inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lg ${focus}`;
const btnGhost = `inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm font-medium transition hover:border-foreground hover:bg-card ${focus}`;

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />{children}</p>;
}

function SectionHead({ idx, label, title }: { idx: string; label: string; title: string }) {
  return (
    <div className="reveal mb-12 grid gap-4 border-t border-foreground/15 pt-6 md:grid-cols-[200px_1fr]">
      <span className="font-mono text-xs text-muted-foreground">{idx} / {label}</span>
      <h2 className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}

function Index() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className={`font-display text-lg font-bold tracking-tight ${focus}`}>HARISH<span className="text-accent-ink">.</span>S</a>
          <nav aria-label="Primary" className="hidden gap-8 md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className={`text-sm text-muted-foreground transition hover:text-foreground ${focus}`}>{l}</a>)}
          </nav>
          <a href="#contact" className={`rounded-full bg-accent px-4 py-2 text-xs font-semibold text-accent-foreground transition hover:-translate-y-0.5 ${focus}`}>Let's connect</a>
        </div>
        <nav aria-label="Mobile" className="flex justify-around border-t border-foreground/10 py-2 md:hidden">
          {nav.map(([l, h]) => <a key={h} href={h} className={`text-xs text-muted-foreground ${focus}`}>{l}</a>)}
        </nav>
      </header>

      <main id="main">
        <section id="top" className="tech-grid scroll-mt-24">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:py-28">
            <div className="reveal">
              <Eyebrow>ECE Student • Embedded Systems • Applied AI</Eyebrow>
              <h1 className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight md:text-6xl">
                I build technology that connects the <span className="bg-accent px-1">physical</span> and digital worlds.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                I'm Harish S, an Electronics and Communication Engineering student at Kongu Engineering College, interested in embedded systems, robotics, precision agriculture and practical AI.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className={btnPrimary}>Explore my work <ArrowRight className="h-4 w-4" /></a>
                <a href="#contact" className={btnGhost}>Get in touch</a>
              </div>
              <p className="mt-8 flex items-center gap-2 font-mono text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> Based in Tamil Nadu, India · Open to collaborations</p>
            </div>
            <div className="reveal mx-auto aspect-square w-full max-w-md rounded-2xl border border-foreground/15 bg-background/70 p-4">
              <HeroCircuit />
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <SectionHead idx="01" label="About" title="Learning by building." />
          <div className="reveal grid gap-8 md:grid-cols-[200px_1fr]">
            <div />
            <div className="grid gap-6 text-lg text-muted-foreground md:grid-cols-2">
              <p>I learn best with a soldering iron in one hand and a serial monitor open on the other. Most of my projects start as a real problem — a field that needs soil data, a greenhouse that needs steady conditions — and turn into circuits, firmware and a screen to make sense of it all.</p>
              <p>My work sits between electronics, microcontroller firmware, connected devices and the software interfaces people actually use. I'm still learning every week, and I enjoy projects where hardware and code have to meet halfway.</p>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <SectionHead idx="02" label="Selected work" title="Projects I've been building." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <article key={p.name} className={`reveal group flex flex-col overflow-hidden rounded-2xl border border-foreground/12 bg-card transition hover:-translate-y-1 hover:border-foreground/40 hover:shadow-xl ${i === 0 ? "md:col-span-2" : ""}`}>
                <div className={`relative overflow-hidden border-b border-foreground/10 ${p.visual === "hud" ? "bg-black" : "tech-grid bg-secondary p-6"} ${i === 0 ? "h-64 md:h-80" : "h-52"}`}>
                  {p.visual === "hud" ? (
                    <img src={bikeHudHero} alt="Handlebar-mounted navigation display showing a right-turn arrow, paired over Bluetooth with a smartphone map" width={1600} height={1008} loading="lazy" className="h-full w-full object-cover object-[center_40%] transition duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="h-full transition duration-500 group-hover:scale-[1.03]"><ProjectVisual kind={p.visual} /></div>
                  )}
                  <span className={`absolute left-4 top-4 font-mono text-xs ${p.visual === "hud" ? "text-white/70" : "text-muted-foreground"}`}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm font-medium text-accent-ink">{p.tagline}</p>
                  <p className="mt-4 text-muted-foreground">{p.summary}</p>
                  {p.status && <p className="mt-4 rounded-lg border border-dashed border-foreground/25 px-3 py-2 font-mono text-xs text-muted-foreground">{p.status}</p>}
                  <p className="mt-4 font-mono text-xs text-muted-foreground"><span className="text-foreground">Role —</span> {p.role}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                    {p.tags.map((t) => <li key={t} className="rounded-full border border-foreground/15 px-3 py-1 font-mono text-[11px]">{t}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20">
          <SectionHead idx="03" label="Toolkit" title="What I'm working with." />
          <div className="grid gap-6 md:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="reveal rounded-2xl border border-foreground/12 bg-card p-6">
                <h3 className="font-display text-lg font-semibold">{g.group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="rounded-md bg-secondary px-3 py-1.5 text-sm transition hover:bg-accent">{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-5 py-20">
          <div className="reveal mx-auto max-w-6xl rounded-3xl bg-primary p-8 text-primary-foreground md:p-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase opacity-70">04 / Contact</p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-tight md:text-5xl">Have an engineering idea or student project? Let's build it together.</h2>
            <p className="mt-4 max-w-xl opacity-75">I'm open to collaborating on embedded systems, robotics, agri-tech and practical AI projects.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={contact.email} className={`inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 ${focus}`}><Mail className="h-4 w-4" /> Email me</a>
              {[[contact.linkedin, "LinkedIn", Linkedin], [contact.github, "GitHub", Github]].map(([href, l, Icon]) => {
                const I = Icon as typeof Mail;
                return <a key={l as string} href={href as string} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium transition hover:border-primary-foreground ${focus}`}><I className="h-4 w-4" /> {l as string} <ArrowUpRight className="h-3.5 w-3.5" /></a>;
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-2 border-t border-foreground/10 px-5 py-8 font-mono text-xs text-muted-foreground md:flex-row">
        <span>© {new Date().getFullYear()} Harish S</span>
        <span>ECE • Kongu Engineering College</span>
      </footer>
    </div>
  );
}
