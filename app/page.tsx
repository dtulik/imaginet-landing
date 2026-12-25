"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactNode } from "react";

const LINKEDIN = "https://www.linkedin.com/in/dariusz-tulik-b58b65a8/";
const EMAIL = "dariusz.tulik@imaginet.pl";
const EASE = [0.22, 1, 0.36, 1] as const;

/* ---------------------------------- helpers --------------------------------- */

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div onPointerMove={onMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`font-medium tracking-tight ${className}`}>
      Imagi<span className="font-bold">NET</span>
      <span className="text-gradient">.</span>
    </span>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-[#b9c0d4] uppercase">
      {children}
    </span>
  );
}

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead?: string }) {
  return (
    <Reveal className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-fade mt-6 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] md:text-6xl">{title}</h2>
      {lead && <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">{lead}</p>}
    </Reveal>
  );
}

/* ---------------------------------- navbar ---------------------------------- */

const navLinks = [
  { href: "#uslugi", label: "Usługi" },
  { href: "#realizacje", label: "Realizacje" },
  { href: "#proces", label: "Proces" },
  { href: "#ai", label: "AI" },
  { href: "#o-mnie", label: "O mnie" },
];

function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        aria-label="Nawigacja główna"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE }}
        className={`relative flex w-full items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 md:px-5 ${
          scrolled
            ? "max-w-3xl border-white/10 bg-[#0a0c14]/92 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.8)]"
            : "max-w-6xl border-transparent bg-transparent"
        }`}
      >
        <a href="#" className="text-xl" aria-label="ImagiNET – strona główna">
          <Brand />
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm text-[#aab1c4] transition hover:bg-white/5 hover:text-white">
              {l.label}
            </a>
          ))}
        </div>
        <a href="#kontakt" className="hidden rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/85 md:inline-flex">
          Porozmawiajmy
        </a>
        <button
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Zamknij menu" : "Otwórz menu"}
          onClick={() => setOpen(!open)}
        >
          <span className={`block h-px w-4 bg-white transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-4 bg-white transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-[calc(100%+10px)] flex flex-col gap-1 rounded-3xl border border-white/10 bg-[#0a0c14] p-3 md:hidden"
            >
              {[...navLinks, { href: "#kontakt", label: "Kontakt" }].map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-base text-[#d4d8e4] hover:bg-white/5">
                  {l.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

/* ----------------------------------- hero ----------------------------------- */

const headlineTop = ["Oprogramowanie,", "które"];
const headlineBottom = ["rośnie", "razem", "z", "Twoją", "firmą."];

function Word({ children, i, className = "" }: { children: string; i: number; className?: string }) {
  return (
    <motion.span
      className={`inline-block ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15 + i * 0.07, ease: EASE }}
    >
      {children}
      {" "}
    </motion.span>
  );
}

function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  // Poświata za kursorem: jedna warstwa przesuwana transformem, max. raz na klatkę.
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const el = glowRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.classList.add("is-active");
    });
  };
  const onLeave = () => glowRef.current?.classList.remove("is-active");

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-32"
    >
      <div className="aurora" aria-hidden="true" />
      <div className="grid-bg" aria-hidden="true" />
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pb-12 text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <a href="#kontakt" className="glass inline-flex items-center gap-3 rounded-full py-1.5 pr-4 pl-3 text-sm text-[#c9cfdf] transition hover:border-white/20">
            <span className="badge-dot" />
            Przyjmuję nowe projekty
            <span className="text-muted">→</span>
          </a>
        </motion.div>

        <h1 className="mx-auto mt-8 max-w-6xl text-[clamp(2.25rem,5.8vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
          <span className="block text-white">
            {headlineTop.map((w, i) => (
              <Word key={w} i={i}>
                {w}
              </Word>
            ))}
          </span>
          <span className="block">
            {headlineBottom.map((w, i) => (
              <Word key={w} i={i + headlineTop.length} className="text-gradient">
                {w}
              </Word>
            ))}
          </span>
        </h1>

        <motion.p
          className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        >
          Projektuję i buduję aplikacje, backend .NET oraz integracje dla firm.
          <br />
          Od pierwszego szkicu pomysłu po stabilny system na produkcji.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
        >
          <a href="#kontakt" className="btn-beam">
            Umów bezpłatną rozmowę <span className="arrow">→</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            LinkedIn <span className="arrow">↗</span>
          </a>
        </motion.div>
      </div>

      <TechMarquee />
    </section>
  );
}

/* ---------------------------------- marquee --------------------------------- */

const tech = [".NET", "C#", "ASP.NET Core", "Azure", "SQL Server", "REST API", "gRPC", "Docker", "Entity Framework", "Integracje", "Mikroserwisy", "CI/CD"];

function TechMarquee() {
  return (
    <div role="region" aria-label="Technologie" className="border-y border-white/5 bg-[#05060a]/60 py-5">
      <div className="marquee overflow-hidden">
        <div className="marquee-track">
          {[...tech, ...tech].map((t, i) => (
            <span key={i} aria-hidden={i >= tech.length} className="mx-7 flex items-center gap-7 font-mono text-sm whitespace-nowrap text-[#6f7890]">
              {t}
              <span className="text-indigo-400/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------- services --------------------------------- */

function FlowViz() {
  const items = ["Pomysł", "Kod", "Wdrożenie"];
  return (
    <div className="mt-8 flex items-center gap-2 sm:gap-3">
      {items.map((it, i) => (
        <div key={it} className="flex items-center gap-2 sm:gap-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.25, duration: 0.5 }}
            className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm ${
              i === items.length - 1 ? "border-indigo-400/40 bg-indigo-500/15 text-indigo-200" : "border-white/10 bg-white/[0.03] text-[#c9cfdf]"
            }`}
          >
            {it}
          </motion.span>
          {i < items.length - 1 && (
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.25, duration: 0.5 }}
              className="h-px w-4 origin-left bg-gradient-to-r from-indigo-400 to-violet-400 sm:w-10"
            />
          )}
        </div>
      ))}
    </div>
  );
}

function IntegrationViz() {
  const nodes = ["ERP", "CRM", "API", "BI"];
  return (
    <div className="relative mt-8 flex h-28 items-center justify-center">
      <div className="absolute grid h-14 w-14 place-items-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 text-xs font-semibold text-indigo-100 shadow-[0_0_40px_rgba(99,102,241,0.35)]">
        Core
      </div>
      {nodes.map((n, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 + Math.PI / 4;
        const x = Math.cos(angle) * 150;
        const y = Math.sin(angle) * 46;
        return (
          <motion.span
            key={n}
            initial={{ opacity: 0, x: 0, y: 0 }}
            whileInView={{ opacity: 1, x, y }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 * i, duration: 0.8, ease: EASE }}
            className="absolute rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#b9c0d4]"
          >
            {n}
          </motion.span>
        );
      })}
    </div>
  );
}

function Sparkline() {
  return (
    <svg viewBox="0 0 200 60" className="sparkline mt-6 h-16 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="spark" x1="0" x2="1">
          <stop offset="0" stopColor="#f87171" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.18" />
          <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 8 L25 14 L45 6 L70 20 L95 18 L120 34 L145 38 L170 46 L200 50 L200 60 L0 60 Z" fill="url(#spark-fill)" />
      <path className="line" d="M0 8 L25 14 L45 6 L70 20 L95 18 L120 34 L145 38 L170 46 L200 50" fill="none" stroke="url(#spark)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CodeViz() {
  return (
    <pre className="mt-6 overflow-hidden rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-[12px] leading-relaxed text-[#9aa3b8]">
      <code>
        <span className="text-violet-300">app</span>.<span className="text-cyan-300">MapPost</span>(<span className="text-emerald-300">&quot;/orders&quot;</span>,{"\n"}
        {"  "}<span className="text-violet-300">async</span> (Order o, IBus bus) =&gt;{"\n"}
        {"  "}{"{"} <span className="text-violet-300">await</span> bus.<span className="text-cyan-300">Publish</span>(o);{"\n"}
        {"    "}<span className="text-violet-300">return</span> Results.<span className="text-cyan-300">Accepted</span>(); {"}"}
        <span className="caret" />
      </code>
    </pre>
  );
}

function Services() {
  return (
    <section id="uslugi" className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 md:pt-20 md:pb-20">
      <SectionHead
        eyebrow="Usługi"
        title={
          <>
            Od pomysłu do systemu,
            <br />
            który po prostu działa.
          </>
        }
        lead="Nowa aplikacja, rozwój tego, co już masz, albo problem, który trzeba wreszcie rozwiązać. Zaczynamy tam, gdzie jesteś."
      />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <SpotlightCard className="h-full p-7 md:p-9">
            <p className="font-mono text-xs text-indigo-300">01 — Nowe aplikacje</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Masz pomysł? Zbudujmy go.</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">
              Pomogę ustalić zakres, zaprojektować architekturę i dowieźć działający produkt. Bez zbędnej złożoności, z myślą o tym, co będzie za rok.
            </p>
            <FlowViz />
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.08}>
          <SpotlightCard className="h-full p-7">
            <p className="font-mono text-xs text-cyan-300">02 — Wydajność</p>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">System działa wolno?</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Sprawdzę, co spowalnia aplikację lub bazę danych. Dostaniesz listę przyczyn, plan naprawy i wycenę.</p>
            <Sparkline />
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.04}>
          <SpotlightCard className="h-full p-7">
            <p className="font-mono text-xs text-violet-300">03 — Backend .NET</p>
            <h3 className="mt-4 text-xl font-semibold tracking-tight">API, które się skaluje</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">Czysty, testowalny kod w ASP.NET Core. Gotowy na rozwój i większy ruch.</p>
            <CodeViz />
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-4" delay={0.1}>
          <SpotlightCard className="h-full p-7 md:p-9">
            <p className="font-mono text-xs text-indigo-300">04 — Rozwój i integracje</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">Twój system potrzebuje kolejnego kroku.</h3>
            <p className="mt-3 max-w-lg leading-relaxed text-muted">
              Nowe funkcje, połączenia z innymi systemami i uporządkowany backend. Rozwinę to, co już działa w Twojej firmie, bez przestojów.
            </p>
            <IntegrationViz />
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0.05}>
          <SpotlightCard className="flex h-full flex-col items-start p-7 md:p-9">
            <p className="font-mono text-xs text-cyan-300">05 — Stała opieka</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Masz system, ale nie masz programisty?</h3>
            <p className="mt-3 leading-relaxed text-muted">Zajmę się Twoją aplikacją, sklepem lub stroną. Stała kwota miesięcznie, bez zatrudniania kogoś na etat.</p>
            <ul className="mt-6 mb-8 space-y-2.5 text-sm text-[#d4d8e4]">
              {["Regularne aktualizacje", "Kontrola, czy wszystko działa", "Drobne poprawki i zmiany"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan-500/15 text-[11px] text-cyan-200">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <a href="#kontakt" className="btn-ghost mt-auto">
              Zapytaj o opiekę <span className="arrow">→</span>
            </a>
          </SpotlightCard>
        </Reveal>

        <Reveal className="md:col-span-3" delay={0.1}>
          <SpotlightCard className="flex h-full flex-col items-start p-7 md:p-9">
            <p className="font-mono text-xs text-violet-300">06 — Architektura i konsultacje</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Druga para oczu dla Twojej technologii.</h3>
            <p className="mt-3 leading-relaxed text-muted">Pomagam podjąć decyzje, zanim staną się kosztowne.</p>
            <ul className="mt-6 mb-8 space-y-2.5 text-sm text-[#d4d8e4]">
              {["Przegląd architektury i kodu", "Wybór technologii", "Plan migracji"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-violet-500/20 text-[11px] text-violet-200">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <a href="#kontakt" className="btn-ghost mt-auto">
              Zapytaj o konsultację <span className="arrow">→</span>
            </a>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- highlights --------------------------------- */

const highlights = [
  { big: "1:1", title: "Bezpośredni kontakt", text: "Rozmawiasz z osobą, która pisze kod. Bez pośredników." },
  { big: "17 lat", title: "Doświadczenie w .NET", text: "Backend, API i integracje to moja codzienność od 2009 roku." },
  { big: "Etapy", title: "Jasny plan", text: "Wiesz, co powstaje, w jakiej kolejności i dlaczego." },
  { big: "Fit", title: "Praktyczne podejście", text: "Tyle technologii, ile naprawdę potrzebuje projekt." },
];

function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.06}>
            <SpotlightCard className="h-full p-6">
              <p className="text-gradient text-4xl font-semibold tracking-tight">{h.big}</p>
              <p className="mt-4 font-medium text-white">{h.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{h.text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------- work ----------------------------------- */

type Project = {
  name: string;
  kind: string;
  /** Adres bez https://, tak jak widać go w pasku przeglądarki. */
  domain: string;
  text: string;
  points: string[];
  tech: string[];
  note?: string;
  /** Zaplecze niewidoczne dla klientów, zrzuty 2000 × 1280. */
  panel?: { title: string; text: string; image: string }[];
  /** Kolor poświaty za zrzutami ekranu. */
  glow: string;
  /** Zrzuty z folderu public/realizacje: komputer 1440 × 900, telefon 390 × 844. */
  desktop: string;
  phone: string;
};

/** Kolejna realizacja to kolejny wpis na liście. Co druga karta ma zrzuty po lewej stronie. */
const projects: Project[] = [
  {
    name: "Ul. Miodowa",
    kind: "Sklep internetowy",
    domain: "ulmiodowa.pl",
    text: "Sklep z miodami, w którym smaku szuka się po kolorze. Zaprojektowany, zaprogramowany i uruchomiony od zera.",
    points: [
      "Panel do produktów, zamówień i ustawień",
      "Tak samo wygodny na telefonie i na komputerze",
      "Własny serwer z codzienną kopią zapasową",
    ],
    tech: [".NET 10", "PostgreSQL", "React", "TypeScript", "Docker"],
    note: "Wersja demonstracyjna, zamawianie jest wyłączone.",
    glow: "rgba(245, 171, 53, 0.34)",
    desktop: "/realizacje/ul-miodowa-komputer.webp",
    phone: "/realizacje/ul-miodowa-telefon.webp",
    panel: [
      { title: "Zamówienia", text: "Wszystkie w jednym miejscu, z filtrem statusów.", image: "/realizacje/ul-miodowa-panel-zamowienia.webp" },
      { title: "Szczegóły zamówienia", text: "Zmiana statusu i pełna historia.", image: "/realizacje/ul-miodowa-panel-zamowienie.webp" },
      { title: "Produkty", text: "Zdjęcia, ceny i warianty bez pomocy programisty.", image: "/realizacje/ul-miodowa-panel-produkt.webp" },
    ],
  },
];

type Shot = { src: string; title: string; width: number; height: number };

/** Zdjęcie do powiększenia. To zwykły link, więc można je też otworzyć w nowej karcie. */
function ZoomLink({ shot, onOpen, className = "", children }: { shot: Shot; onOpen: () => void; className?: string; children: ReactNode }) {
  const onClick = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    onOpen();
  };
  return (
    <a href={shot.src} onClick={onClick} className={`zoom ${className}`} aria-label={`Powiększ: ${shot.title}`}>
      {children}
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 5 5M10.5 8v5M8 10.5h5" />
      </svg>
    </a>
  );
}

function Lightbox({ shots, index, onChange }: { shots: Shot[]; index: number | null; onChange: (i: number | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const open = index !== null;
  const shot = open ? shots[index] : null;
  const go = (step: number) => index !== null && onChange((index + step + shots.length) % shots.length);

  useEffect(() => {
    if (open) ref.current?.showModal();
    else ref.current?.close();
  }, [open]);
  useEffect(() => {
    stage.current?.scrollTo(0, 0);
  }, [index]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={shot?.title}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {shot && index !== null && (
        <>
          <div className="lightbox-bar">
            <p>
              {shot.title} <span>{index + 1} / {shots.length}</span>
            </p>
            <button type="button" onClick={() => onChange(null)} aria-label="Zamknij">
              ✕
            </button>
          </div>
          {/* Klik obok zdjęcia zamyka podgląd. */}
          <div ref={stage} className="lightbox-stage" onClick={(e) => e.target === e.currentTarget && onChange(null)}>
            <Image key={shot.src} src={shot.src} alt={shot.title} width={shot.width} height={shot.height} unoptimized className={shot.width > shot.height ? "is-wide" : "is-tall"} />
          </div>
          <div className="lightbox-nav">
            <button type="button" onClick={() => go(-1)} aria-label="Poprzednie zdjęcie">
              ←
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Następne zdjęcie">
              →
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}

function WorkCard({ project: p, flip }: { project: Project; flip: boolean }) {
  const url = `https://${p.domain}`;
  const [zoomed, setZoomed] = useState<number | null>(null);
  const shots: Shot[] = [
    { src: p.desktop, title: `${p.name} na komputerze`, width: 2000, height: 1250 },
    { src: p.phone, title: `${p.name} na telefonie`, width: 780, height: 1688 },
    ...(p.panel ?? []).map((s) => ({ src: s.image, title: `Panel: ${s.title.toLowerCase()}`, width: 2000, height: 1280 })),
  ];
  return (
    <SpotlightCard className="work-card grid grid-cols-1 lg:grid-cols-[1fr_1.45fr]">
      <div className={`flex flex-col items-start p-7 md:p-10 ${flip ? "lg:order-2" : ""}`}>
        <p className="font-mono text-xs text-indigo-300">{p.kind}</p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">{p.name}</h3>
        <p className="mt-4 leading-relaxed text-[#b9c0d4]">{p.text}</p>
        <ul className="mt-6 space-y-3 text-sm">
          {p.points.map((t) => (
            <li key={t} className="flex items-start gap-3 text-[#d4d8e4]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-500/20 text-[11px] text-indigo-200" aria-hidden="true">
                ✓
              </span>
              {t}
            </li>
          ))}
        </ul>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologie">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#aab1c4]">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 lg:mt-auto lg:pt-8">
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            Zobacz {p.domain} <span className="arrow">↗</span>
          </a>
          {p.note && <p className="mt-4 text-xs text-muted">{p.note}</p>}
        </div>
      </div>

      <div className={`work-stage order-first ${flip ? "lg:order-1" : "lg:order-none"}`} style={{ "--glow": p.glow } as CSSProperties}>
        <div className="work-browser">
          <div className="work-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{p.domain}</span>
          </div>
          <ZoomLink shot={shots[0]} onOpen={() => setZoomed(0)}>
            <Image src={p.desktop} alt={`Strona główna ${p.domain} na komputerze`} width={2000} height={1250} sizes="(min-width: 1024px) 600px, 90vw" />
          </ZoomLink>
        </div>
        <div className="work-phone">
          <ZoomLink shot={shots[1]} onOpen={() => setZoomed(1)}>
            <Image src={p.phone} alt={`Strona główna ${p.domain} na telefonie`} width={780} height={1688} sizes="170px" />
          </ZoomLink>
        </div>
      </div>

      {p.panel && (
        <div className="border-t border-white/[0.07] p-7 md:p-10 lg:order-3 lg:col-span-2">
          <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
            <h4 className="text-xl font-semibold tracking-tight md:text-2xl">Tak wygląda od zaplecza</h4>
            <p className="text-xs text-muted">Klienci i zamówienia na zrzutach są przykładowe.</p>
          </div>
          <ul className="work-panel mt-6">
            {p.panel.map((s, i) => (
              <li key={s.title}>
                <ZoomLink shot={shots[i + 2]} onOpen={() => setZoomed(i + 2)}>
                  <Image src={s.image} alt={`Panel sklepu: ${s.title.toLowerCase()}`} width={2000} height={1280} sizes="(min-width: 1024px) 340px, 80vw" />
                </ZoomLink>
                <p className="mt-4 font-medium text-white">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Lightbox shots={shots} index={zoomed} onChange={setZoomed} />
    </SpotlightCard>
  );
}

function Work() {
  return (
    <section id="realizacje" className="relative mx-auto max-w-6xl px-5 pt-16 md:pt-24">
      <SectionHead
        eyebrow="Portfolio"
        title={
          <>
            <span className="text-gradient">Ostatnie</span> realizacje
          </>
        }
        lead="Od strony klienta i od zaplecza. Wejdź, poklikaj i oceń."
      />
      <div className="grid grid-cols-1 gap-4">
        {projects.map((p, i) => (
          <Reveal key={p.domain}>
            <WorkCard project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-7 md:p-9">
              <p className="font-mono text-xs text-cyan-300">W przygotowaniu</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">Strona dla położnej</h3>
              <p className="mt-3 leading-relaxed text-muted">Wizytówka z zapisami na zajęcia przed porodem. Wkrótce w sieci.</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className="flex h-full flex-col items-start p-7 md:p-9">
              <p className="font-mono text-xs text-violet-300">Następna</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">Może Twoja?</h3>
              <a href="#kontakt" className="btn-ghost mt-5">
                Opowiedz o projekcie <span className="arrow">→</span>
              </a>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- process --------------------------------- */

const steps = [
  { title: "Rozmowa", text: "Poznaję Twój pomysł, potrzeby i cel biznesowy. Bezpłatnie i bez zobowiązań." },
  { title: "Plan", text: "Ustalamy zakres, priorytety i pierwszy etap. Wiesz, co dostaniesz i kiedy." },
  { title: "Realizacja", text: "Buduję w krótkich iteracjach. Regularnie pokazuję postępy i zbieram feedback." },
];

function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="proces" className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
      <SectionHead
        eyebrow="Proces"
        title={
          <>
            Najpierw rozmowa.
            <br />
            Potem konkretny plan.
          </>
        }
        lead="Trzy proste kroki od pomysłu do wspólnej pracy."
      />
      <div ref={ref} className="relative">
        <div className="absolute top-6 right-[16.66%] left-[16.66%] hidden h-px bg-white/10 md:block" aria-hidden="true">
          <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
        </div>
        <div className="absolute top-0 bottom-0 left-6 w-px bg-white/10 md:hidden" aria-hidden="true">
          <motion.div style={{ scaleY: progress }} className="h-full w-full origin-top bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400" />
        </div>
        <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
              className="relative flex gap-6 md:flex-col md:items-center md:text-center"
            >
                <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-indigo-400/40 bg-[#0b0d18] font-mono text-sm text-indigo-200 shadow-[0_0_30px_rgba(99,102,241,0.45)]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight md:mt-6">{s.title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-muted md:mx-auto">{s.text}</p>
                </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------ AI ------------------------------------ */

const aiIcons: Record<string, ReactNode> = {
  zap: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v6c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  spark: <path d="M12 3c.6 4.4 1.6 6.4 6 7-4.4.6-5.4 2.6-6 7-.6-4.4-1.6-6.4-6-7 4.4-.6 5.4-2.6 6-7Z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
};

const aiPoints = [
  {
    icon: "zap",
    title: "Szybciej",
    text: "AI przejmuje powtarzalną pracę. Prototyp widzisz wcześniej, a ja mam więcej czasu na architekturę i Twój biznes.",
  },
  {
    icon: "shield",
    title: "Bezpieczniej",
    text: "Każda linia przechodzi mój przegląd i testy. AI to narzędzie, a odpowiedzialność za kod zawsze jest po mojej stronie.",
  },
  {
    icon: "spark",
    title: "Aktualne standardy",
    text: "Najnowsze wersje .NET, sprawdzone wzorce i dobre praktyki. Bez przestarzałych rozwiązań.",
  },
  {
    icon: "lock",
    title: "Twoje dane pod kontrolą",
    text: "To Ty decydujesz, co może trafić do narzędzi AI. Poufne informacje zostają poufne.",
  },
];

const pipeline = ["AI przyspiesza", "Ja weryfikuję", "Testy", "Wdrożenie"];

function AiPipeline() {
  return (
    <div className="relative mt-10">
      <div className="absolute top-1/2 right-[6%] left-[6%] hidden h-px -translate-y-1/2 overflow-hidden bg-white/10 sm:block" aria-hidden="true">
        <span className="pipeline-pulse" />
      </div>
      <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-12 lg:gap-20">
        {pipeline.map((p, i) => (
          <li
            key={p}
            className={`rounded-full border px-3 py-2 text-center text-xs sm:text-sm ${
              i === 1 ? "border-indigo-400/40 bg-[#14152a] text-indigo-100" : "border-white/10 bg-[#0b0d14] text-[#c9cfdf]"
            }`}
          >
            {p}
          </li>
        ))}
      </ol>
    </div>
  );
}

function AiSection() {
  return (
    <section id="ai" className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <Reveal>
        <div className="ai-frame rounded-[32px] p-px">
          <div className="relative overflow-hidden rounded-[31px] bg-[#07080e] px-6 py-12 md:px-12 md:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(99,102,241,0.16),transparent_60%),radial-gradient(50%_70%_at_100%_100%,rgba(34,211,238,0.1),transparent_60%)]" aria-hidden="true" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
              <div>
                <Eyebrow>
                  <span className="text-gradient font-semibold">AI</span> w moim warsztacie
                </Eyebrow>
                <h2 className="mt-6 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] md:text-5xl">
                  <span className="text-fade">AI przyspiesza.</span>
                  <br />
                  <span className="text-gradient">Doświadczenie decyduje.</span>
                </h2>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-[#b9c0d4]">
                  Na co dzień pracuję z nowoczesnymi narzędziami AI. Dzięki nim dostarczam szybciej, a jakość, bezpieczeństwo i decyzje techniczne zostają w rękach doświadczonego programisty.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {aiPoints.map((p) => (
                  <SpotlightCard key={p.title} className="p-5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-200" aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        {aiIcons[p.icon]}
                      </svg>
                    </span>
                    <p className="mt-4 font-medium text-white">{p.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
            <AiPipeline />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ----------------------------------- about ---------------------------------- */

function About() {
  return (
    <section id="o-mnie" className="relative mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal>
          <SpotlightCard className="relative aspect-[4/3] overflow-hidden md:aspect-[4/5]">
            <Image
              src="/hero.png"
              alt="Stanowisko programisty z trzema monitorami pełnymi kodu"
              fill
              sizes="(min-width: 768px) 540px, 100vw"
              className="-z-10 object-cover object-[45%_center] opacity-80"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#05060a] via-[#05060a]/40 to-[#05060a]/10" aria-hidden="true" />
            <div className="glass absolute top-4 right-4 flex items-center gap-3 rounded-2xl bg-[#0b0d14]/80 px-3.5 py-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 font-mono text-[11px] font-bold">.N</span>
              <div>
                <p className="text-sm font-medium text-white">Build succeeded</p>
                <p className="font-mono text-[10px] text-muted">0 errors · 0 warnings</p>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
              <Brand className="text-4xl md:text-5xl" />
              <p className="mt-3 font-mono text-xs tracking-[0.2em] text-[#aab1c4] uppercase">Pomysł → Kod → Rozwiązanie</p>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>O mnie</Eyebrow>
          <h2 className="mt-6 text-4xl leading-[1.08] font-semibold tracking-[-0.035em] md:text-5xl">
            <span className="text-fade">Technologia ma</span>
            <br />
            <span className="text-gradient">ułatwiać Ci pracę.</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#c4cad8]">
            Nazywam się Dariusz Tulik. Jestem .NET developerem od 2009 roku. Projektuję i rozwijam backend, API oraz integracje systemów.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Zaczynam od zrozumienia Twojego biznesu, a dopiero potem dobieram technologię. Dzięki temu powstaje rozwiązanie, które jest proste w utrzymaniu i gotowe na rozwój.
          </p>
          <ul className="mt-8 space-y-3">
            {["Bezpośrednia współpraca, bez warstw pośredników", "Przejrzysta komunikacja i regularne demo postępów", "Kod, który zrozumie także kolejny zespół"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[#d4d8e4]">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-indigo-500/20 text-[11px] text-indigo-200">✓</span>
                {t}
              </li>
            ))}
          </ul>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-9">
            Poznaj mnie na LinkedIn <span className="arrow">↗</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- contact --------------------------------- */

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    let ok = false;
    try {
      // Clipboard API działa tylko w bezpiecznym kontekście (https / localhost).
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      // Fallback dla http / starszych przeglądarek – bez otwierania klienta poczty.
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  return (
    <button type="button" onClick={copy} className="btn-ghost relative" aria-live="polite" title="Kopiuj adres e-mail">
      <span className="font-mono text-sm">{EMAIL}</span>
      <span className="text-xs text-muted">{copied ? "Skopiowano ✓" : "Kopiuj"}</span>
    </button>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="px-5 py-12 md:py-20">
      <Reveal className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[36px] border border-white/10 px-6 py-16 text-center md:py-24">
        <div className="aurora opacity-80" aria-hidden="true" />
        <div className="grid-bg" aria-hidden="true" />
        <Eyebrow>
          <span className="badge-dot" /> Zacznijmy od rozmowy
        </Eyebrow>
        <h2 className="mx-auto mt-7 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
          <span className="text-fade">Co zbudujemy</span>
          <br />
          <span className="text-gradient">razem?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[#b9c0d4]">Napisz kilka zdań o swoim pomyśle lub problemie. Odpowiem i zaproponuję następny krok.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={`mailto:${EMAIL}`} className="btn-beam">
            Napisz do mnie <span className="arrow">→</span>
          </a>
          <CopyEmail />
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------------------------- footer ---------------------------------- */

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 border-t border-white/5 px-5 py-10 text-sm text-muted lg:flex-row">
      <a href="#" className="text-lg text-white" aria-label="ImagiNET – strona główna">
        <Brand />
      </a>
      <div className="space-y-1.5 text-center">
        <p>© {new Date().getFullYear()} ImagiNET · Oprogramowanie dla firm</p>
        <p className="text-xs">
          Dariusz Tulik · NIP 6821703094 <span className="hidden md:inline">·</span> <br className="md:hidden" />
          ul. Księdza Tomasza Banacha 67, 32-095 Sieciechowice
        </p>
      </div>
      <div className="flex gap-6">
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
          LinkedIn ↗
        </a>
        <a href="#" className="transition hover:text-white">
          Na górę ↑
        </a>
      </div>
    </footer>
  );
}

/* ----------------------------------- page ----------------------------------- */

export default function Home() {
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400"
        style={{ scaleX: scrollYProgress }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <Services />
        <Highlights />
        <Work />
        <Process />
        <AiSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
