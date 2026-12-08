import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { GitHubIcon, Icon, LinkedInIcon, WhatsAppIcon } from "@/components/Icon";
import { ABOUT, CASE_STUDY, HIGHLIGHTS, LINKS, PROCESS, SERVICES, SITE } from "@/lib/site";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const btnPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-6 font-medium text-white shadow-lg shadow-accent-strong/25 transition hover:bg-accent";
const btnGhost =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line bg-surface/60 px-6 font-medium transition hover:border-accent/60 hover:bg-surface-2";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{children}</p>;
}

function ext(href: string) {
  return { href, target: "_blank", rel: "noopener noreferrer" } as const;
}

export default function Home() {
  const [mainShot, ...otherShots] = CASE_STUDY.shots;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent-strong focus:px-4 focus:py-2">
        Skip to content
      </a>

      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/75 backdrop-blur-lg">
        <nav className={`${container} flex h-16 items-center justify-between`} aria-label="Main">
          <a href="#top" className="font-semibold tracking-tight">
            Mourish<span className="text-accent">.</span>
          </a>
          <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-ink">{n.label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex h-9 items-center rounded-full bg-accent-strong px-4 text-sm font-medium text-white transition hover:bg-accent">
            Hire me
          </a>
        </nav>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent-strong/20 blur-3xl" />
          <div className={`${container} relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr]`}>
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                </span>
                Open to freelance work
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
                Websites, web apps &amp; AI that{" "}
                <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">grow your business</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                I&apos;m {SITE.name}, a freelance web &amp; AI developer in {SITE.location}. I build fast, SEO-ready
                websites with admin panels you can run yourself, plus custom backends and AI features.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contact" className={btnPrimary}>
                  Start a project <Icon name="arrow" className="size-4" />
                </a>
                <a {...ext(LINKS.whatsapp)} className={btnGhost}>
                  <WhatsAppIcon className="size-5 text-emerald-400" /> Chat on WhatsApp
                </a>
              </div>
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
                {HIGHLIGHTS.map((h) => (
                  <div key={h.label}>
                    <dt className="sr-only">{h.label}</dt>
                    <dd className="text-xl font-semibold sm:text-2xl">{h.value}</dd>
                    <dd className="mt-1 text-xs text-muted sm:text-sm">{h.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <a href="#work" className="group relative mx-auto block w-full max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent-strong/40 to-fuchsia-500/10 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-accent-strong/20 transition group-hover:border-accent/50">
                <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-red-400/70" />
                  <span className="size-2.5 rounded-full bg-yellow-400/70" />
                  <span className="size-2.5 rounded-full bg-green-400/70" />
                  <span className="ml-2 truncate font-mono text-[11px] text-muted">{CASE_STUDY.domain}</span>
                </div>
                <Image src={mainShot.src} alt={mainShot.alt} width={1440} height={900} priority sizes="(min-width: 1024px) 40vw, 448px" className="w-full" />
                <div className="p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">Featured client project</p>
                  <p className="mt-1.5 flex items-center justify-between gap-3 font-semibold">
                    {CASE_STUDY.client}
                    <Icon name="arrow" className="size-4 text-muted transition group-hover:translate-x-1 group-hover:text-accent" />
                  </p>
                  <p className="mt-1 text-sm text-muted">Website + admin panel · {CASE_STUDY.location}</p>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="border-t border-line/60 py-20 sm:py-28">
          <div className={`${container} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
            <div>
              <Eyebrow>About</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A developer who ships the whole product</h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {ABOUT.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
              <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-base">
                <span className="inline-flex items-center gap-2"><Icon name="pin" className="size-4 text-accent" /> {SITE.location} · working remotely</span>
                <a {...ext(LINKS.portfolio)} className="inline-flex items-center gap-1.5 text-accent hover:underline">
                  Full portfolio &amp; achievements <Icon name="external" className="size-4" />
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-line/60 bg-surface/40 py-20 sm:py-28">
          <div className={container}>
            <div className="max-w-2xl">
              <Eyebrow>Services</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">What I can build for you</h2>
              <p className="mt-4 text-lg text-muted">
                Every project is quoted individually. Tell me what you need and you&apos;ll get a clear scope, timeline and fixed price.
              </p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <article key={s.title} className="group rounded-2xl border border-line bg-surface p-6 transition hover:border-accent/50 sm:p-8">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-strong/15 text-accent ring-1 ring-accent/25">
                    <Icon name={s.icon} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li key={p} className="rounded-full border border-line bg-bg/50 px-3 py-1 text-xs text-muted">{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Case study */}
        <section id="work" className="border-t border-line/60 py-20 sm:py-28">
          <div className={container}>
            <Eyebrow>Client case study</Eyebrow>
            <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{CASE_STUDY.client}</h2>
                <p className="mt-2 text-sm text-muted">Cab &amp; travel services · {CASE_STUDY.location}</p>
                <p className="mt-4 text-lg leading-relaxed text-muted">{CASE_STUDY.summary}</p>
              </div>
              <a {...ext(CASE_STUDY.url)} className={`${btnGhost} shrink-0`}>
                Visit {CASE_STUDY.domain} <Icon name="external" className="size-4" />
              </a>
            </div>

            {/* Screenshots */}
            <figure className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-accent-strong/10">
              <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
                <span className="size-3 rounded-full bg-red-400/70" />
                <span className="size-3 rounded-full bg-yellow-400/70" />
                <span className="size-3 rounded-full bg-green-400/70" />
                <span className="ml-3 truncate rounded-md bg-bg/70 px-3 py-1 font-mono text-xs text-muted">{CASE_STUDY.domain}</span>
              </div>
              <Image src={mainShot.src} alt={mainShot.alt} width={1440} height={900} sizes="(min-width: 1152px) 1088px, 100vw" className="w-full" />
            </figure>
            <ul className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
              {otherShots.map((s) => (
                <li key={s.src}>
                  <figure className="overflow-hidden rounded-xl border border-line bg-surface">
                    <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 1152px) 352px, 33vw" className="w-full" />
                    <figcaption className="px-3 py-2 text-xs text-muted">{s.label}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>

            <dl className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-line bg-surface/60 p-6">
              {CASE_STUDY.stats.map((s) => (
                <div key={s.label} className="text-center">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-semibold text-accent sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>

            {/* Need / Built */}
            <div className="mt-12 grid gap-10 lg:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">What the client needed</h3>
                <ul className="mt-4 space-y-3">
                  {CASE_STUDY.challenge.map((c) => (
                    <li key={c} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold">What I built</h3>
                <ul className="mt-4 space-y-3">
                  {CASE_STUDY.built.map((b) => (
                    <li key={b} className="flex gap-3 leading-relaxed text-muted">
                      <Icon name="check" className="mt-1 size-4 shrink-0 text-emerald-400" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Features */}
            <h3 className="mt-14 text-xl font-semibold">Key features</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CASE_STUDY.features.map((f) => (
                <div key={f.title} className="rounded-2xl border border-line bg-surface p-5">
                  <h4 className="font-medium">{f.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.desc}</p>
                </div>
              ))}
            </div>

            {/* Stack */}
            <h3 className="mt-14 text-xl font-semibold">Tech stack</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {CASE_STUDY.stack.map((t) => (
                <li key={t} className="rounded-full border border-accent/30 bg-accent-strong/10 px-4 py-1.5 font-mono text-sm text-violet-200">{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Process */}
        <section className="border-t border-line/60 bg-surface/40 py-20 sm:py-24">
          <div className={container}>
            <Eyebrow>How I work</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Simple, transparent process</h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p, i) => (
                <li key={p.title} className="rounded-2xl border border-line bg-surface p-6">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <h3 className="mt-3 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative overflow-hidden border-t border-line/60 py-20 sm:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent-strong/15 blur-3xl" />
          <div className={`${container} relative grid gap-12 lg:grid-cols-[1fr_1.3fr]`}>
            <div>
              <Eyebrow>Contact</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Tell me about it. I&apos;ll reply with questions or a quote, usually within 24 hours.
              </p>
              <ul className="mt-8 space-y-3">
                <li>
                  <a {...ext(LINKS.whatsapp)} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-emerald-400/50">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400"><WhatsAppIcon /></span>
                    <span>
                      <span className="block text-sm text-muted">WhatsApp</span>
                      <span className="font-medium">{SITE.whatsappDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={LINKS.email} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:border-accent/50">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-strong/15 text-accent"><Icon name="mail" /></span>
                    <span className="min-w-0">
                      <span className="block text-sm text-muted">Email</span>
                      <span className="block truncate font-medium">{SITE.email}</span>
                    </span>
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a {...ext(LINKS.github)} aria-label="GitHub" className="inline-flex size-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-ink"><GitHubIcon /></a>
                <a {...ext(LINKS.linkedin)} aria-label="LinkedIn" className="inline-flex size-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/50 hover:text-ink"><LinkedInIcon /></a>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-surface/80 p-6 backdrop-blur sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line/60 py-8">
        <div className={`${container} flex flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row`}>
          <p>© {SITE.name} · {SITE.role}</p>
          <a {...ext(LINKS.portfolio)} className="hover:text-ink">Main portfolio ↗</a>
        </div>
      </footer>
    </>
  );
}
