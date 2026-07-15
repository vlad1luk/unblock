import Link from "next/link";
import {
  Magnetic,
  ReadingProgress,
  Reveal,
  RotatingWord,
} from "./interactions";
import { ContactForm } from "./contact-form";
import { PhaseCards, type Phase } from "./phase-cards";
import { Schematic } from "./schematic";
import { SiteFooter, SiteHeader } from "./site-chrome";

const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock";

const solutions = [
  "logiciel_sur_mesure",
  "automatisation",
  "agent_ia",
  "intégration",
  "meilleur_processus",
];

const marqueeItems = [
  "LOGICIEL SUR MESURE",
  "AUTOMATISATION",
  "AGENT IA",
  "INTÉGRATION DE SYSTÈMES",
  "OPTIMISATION DE PROCESSUS",
  "DIAGNOSTIC D’OPÉRATIONS",
];

/* Ce qu'on entend sur le terrain — chaque bulle penche un peu,
   se redresse au survol, et porte son étiquette de coût. */
const bulles = [
  {
    citation:
      "Les commandes rentrent par courriel, on les retape dans Excel, puis dans le système comptable. Trois fois la même commande.",
    etiquette: "des heures perdues chaque semaine",
    teinte: "bubble-butter",
    tilt: "-1.5deg",
  },
  {
    citation:
      "Les retards de production ? On les découvre quand le client appelle pour se plaindre.",
    etiquette: "décisions à l’aveugle",
    teinte: "bubble-sage",
    tilt: "1.2deg",
  },
  {
    citation:
      "Chaque soumission prend trois heures à monter. La moitié des demandes restent sans réponse.",
    etiquette: "contrats offerts aux concurrents",
    teinte: "bubble-coral",
    tilt: "-1deg",
  },
];

const etapes: Phase[] = [
  {
    titre: "Diagnostic",
    tag: "SEMAINE 0",
    keywords: ["30 min", "gratuit", "sur place"],
  },
  {
    titre: "Cadrage",
    tag: "SEMAINE 1",
    keywords: ["terrain", "coûts chiffrés", "options"],
  },
  {
    titre: "Construction",
    tag: "SEMAINES 2+",
    keywords: ["sur mesure", "portée fixe", "livré"],
  },
  {
    titre: "Mesure",
    tag: "EN CONTINU",
    keywords: ["avant / après", "résultat net"],
  },
];

/* Pastille numérotée + intitulé : l'en-tête de chaque section. */
function SectionLabel({
  index,
  title,
  badge = "bg-ink text-paper",
}: {
  index: string;
  title: string;
  badge?: string;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-[0.65rem] font-semibold ${badge}`}
      >
        {index}
      </span>
      <span className="font-mono text-xs tracking-[0.25em] text-ink/60">
        {title}
      </span>
    </div>
  );
}

function CtaDiagnostic({ ghost = false }: { ghost?: boolean }) {
  return (
    <Magnetic>
      <a
        href={MAILTO}
        className={`cta ${ghost ? "cta-ghost" : ""} inline-flex items-center gap-3 px-7 py-4 font-mono text-xs font-medium tracking-[0.15em] uppercase`}
      >
        Diagnostic gratuit — 30 min
        <span aria-hidden className="cta-arrow">
          →
        </span>
      </a>
    </Magnetic>
  );
}

function Marquee() {
  return (
    <div aria-hidden className="marquee overflow-hidden py-2">
      <div className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-3 pr-3">
            {marqueeItems.map((item) => (
              <span key={item} className="flex items-center gap-3">
                <span className="rounded-full border border-rule bg-surface px-4 py-1.5 font-mono text-[0.65rem] tracking-[0.2em] whitespace-nowrap text-ink/70">
                  {item}
                </span>
                <span className="text-accent/70">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <ReadingProgress />
      <SiteHeader />

      <main className="flex-1">
        {/* § 00 — Hero : titre à ligne décalée + schéma de flux animé */}
        <section className="relative">
          <span
            aria-hidden
            className="sparkle top-24 right-10 hidden text-3xl text-butter md:block"
          >
            ✳
          </span>
          <span
            aria-hidden
            className="sparkle top-64 left-8 hidden text-xl text-sage lg:block"
            style={{ "--sparkle-delay": "1.4s" } as React.CSSProperties}
          >
            ❋
          </span>

          <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20">
            <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 font-mono text-[0.65rem] tracking-[0.3em] text-ink/55">
                <span>FIRME D’INGÉNIERIE NUMÉRIQUE — MONTRÉAL, QC</span>
                <span className="hidden sm:inline">
                  PME — RÉPONSE &lt; 24 H
                </span>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="display mt-9 text-[clamp(2.7rem,7vw,5.4rem)] leading-[1.02] font-medium">
                <span className="block">
                  On{" "}
                  <span className="relative inline-block">
                    débloque
                    <svg
                      className="circle-draw"
                      viewBox="0 0 300 110"
                      preserveAspectRatio="none"
                      aria-hidden
                    >
                      <path
                        pathLength={1}
                        d="M222 14 C 274 22, 294 44, 289 62 C 281 92, 196 106, 132 102 C 62 98, 10 80, 11 52 C 12 22, 84 4, 162 7 C 190 8, 214 11, 230 16"
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{" "}
                  ce qui
                </span>
                <span className="block md:ml-[14%]">
                  ralentit votre entreprise
                  <span className="text-accent">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={220} className="hidden md:block">
              <div className="mt-14">
                <Schematic />
              </div>
            </Reveal>

            {/* Sur mobile, la formule remplace la bande de flux */}
            <Reveal delay={220} className="md:hidden">
              <p className="mt-10 font-mono text-sm text-ink/80">
                <span className="text-accent">ƒ</span>(problème) →{" "}
                <RotatingWord
                  words={solutions}
                  className="font-semibold text-accent"
                />
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 border-t border-rule pt-8">
                <div>
                  <p className="hidden font-mono text-sm text-ink/80 md:block">
                    <span className="text-accent">ƒ</span>(problème) →{" "}
                    <RotatingWord
                      words={solutions}
                      className="font-semibold text-accent"
                    />
                  </p>
                  <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink/80">
                    On comprend votre entreprise,{" "}
                    <span className="squiggle">
                      puis on construit ce qu’il lui faut
                    </span>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <CtaDiagnostic />
                  <a
                    href="#methode"
                    className="link-draw font-mono text-xs tracking-[0.2em] text-ink/80 uppercase"
                  >
                    Voir la méthode ↓
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Marquee />

        {/* § 01 — Symptômes : ce qu'on entend sur le terrain */}
        <section id="symptomes" className="relative">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <SectionLabel index="01" title="SYMPTÔMES" badge="bg-butter text-ink" />
            </Reveal>

            <Reveal delay={90}>
              <h2 className="display mt-10 max-w-[22ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                Ça vous dit quelque chose&nbsp;?
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-x-6 gap-y-8 md:grid-cols-3">
              {bulles.map((bulle, i) => (
                <Reveal key={bulle.etiquette} delay={120 + i * 110}>
                  <figure
                    className={`bubble ${bulle.teinte} p-6`}
                    style={{ "--tilt": bulle.tilt } as React.CSSProperties}
                  >
                    <blockquote className="text-[0.95rem] leading-relaxed text-ink/85">
                      «&nbsp;{bulle.citation}&nbsp;»
                    </blockquote>
                    <figcaption className="mt-4">
                      <span className="inline-block rounded-full bg-surface/80 px-3 py-1 font-mono text-[0.6rem] tracking-[0.12em] text-ink/70 uppercase">
                        {bulle.etiquette}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="mt-14 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
                <p className="max-w-[52ch] text-lg leading-relaxed text-ink/80">
                  Chaque irritant a un coût mensuel précis. Notre travail
                  commence par le mesurer — chez vous, sur le terrain,
                  gratuitement.
                </p>
                <CtaDiagnostic ghost />
              </div>
            </Reveal>
          </div>
        </section>

        {/* § 02 — Méthode : quatre étapes reliées par un fil */}
        <section id="methode" className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <SectionLabel index="02" title="MÉTHODE" badge="bg-sage text-ink" />
            </Reveal>

            <Reveal delay={90}>
              <h2 className="display mt-10 max-w-[24ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                Quatre étapes, zéro jargon
                <span className="text-accent">.</span>
              </h2>
            </Reveal>

            <div className="mt-14">
              <PhaseCards phases={etapes} />
            </div>

            <Reveal delay={100}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-sage/25 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase">
                  Option «&nbsp;ne rien construire&nbsp;» incluse
                </span>
                <span className="rounded-full bg-butter/35 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase">
                  Jugé sur le résultat — pas les heures
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* § 03 — Études de cas : la preuve, en construction */}
        <section id="etudes" className="relative border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <span
              aria-hidden
              className="sparkle top-16 left-1/2 hidden text-xl text-sage lg:block"
              style={{ "--sparkle-delay": "1.2s" } as React.CSSProperties}
            >
              ❋
            </span>

            <Reveal>
              <SectionLabel index="03" title="ÉTUDES DE CAS" badge="bg-accent text-paper" />
            </Reveal>

            <Reveal delay={90}>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
                <h2 className="display max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                  Les preuves s’écrivent en ce moment
                  <span className="text-accent">.</span>
                </h2>
                <p className="max-w-[40ch] leading-relaxed text-ink/70">
                  Unblock démarre sur le terrain, auprès des PME de Montréal.
                  Les premières études de cas — vrais problèmes, vrais
                  chiffres, avant / après — apparaîtront ici.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {/* étude de cas réelle */}
              <Reveal delay={120}>
                <Link
                  href="/etudes-de-cas/rs-de-ewool"
                  className="group flex min-h-64 flex-col rounded-3xl border border-rule bg-surface p-7 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
                >
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sage/25 px-3.5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/75 uppercase">
                    ewool · RS&DE
                  </span>
                  <h3 className="display mt-6 text-xl leading-snug font-medium">
                    Automatiser la traçabilité documentaire pour les crédits
                    RS&DE
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    Un système qui relie automatiquement courriels et pièces
                    jointes aux bons projets de recherche — traçable en
                    secondes plutôt qu’en heures lors d’un audit.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 border-t border-rule pt-6 font-mono text-[0.65rem] tracking-[0.15em] text-accent uppercase">
                    Lire l’étude complète
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>

              {/* la prochaine, en cours d'écriture */}
              <Reveal delay={230}>
                <div className="flex min-h-64 flex-col rounded-3xl border-2 border-dashed border-rule p-7">
                  <span className="inline-flex w-fit rotate-[-2deg] items-center gap-2 rounded-full bg-butter/50 px-3.5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/75 uppercase">
                    En cours d’écriture ✍
                  </span>
                  <div className="mt-auto space-y-3 pt-10">
                    <div className="skeleton w-3/4" />
                    <div className="skeleton w-1/2" />
                    <div className="skeleton w-2/3" />
                  </div>
                  <p className="mt-6 border-t border-dashed border-rule pt-4 font-mono text-[0.6rem] tracking-[0.25em] text-ink/45 uppercase">
                    Étude de cas Nº 02
                  </p>
                </div>
              </Reveal>

              {/* la place réservée au visiteur */}
              <Reveal delay={340}>
                <div className="flex min-h-64 flex-col rounded-3xl bg-ink p-7 text-paper">
                  <span className="inline-flex w-fit rotate-2 items-center rounded-full bg-accent px-3.5 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-paper uppercase">
                    Place libre
                  </span>
                  <h3 className="display mt-auto pt-10 text-2xl font-medium">
                    Votre entreprise ici&nbsp;?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper/75">
                    Soyez parmi les premières PME débloquées — et la première
                    étude de cas racontée sur cette page.
                  </p>
                  <a
                    href={MAILTO}
                    className="cta mt-6 inline-flex w-fit items-center gap-3 px-5 py-3 font-mono text-[0.65rem] font-medium tracking-[0.15em] uppercase"
                  >
                    On se parle
                    <span aria-hidden className="cta-arrow">
                      →
                    </span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* § 04 — Manifeste : grande carte pastel + lien vers À propos */}
        <section id="manifeste" className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <SectionLabel index="04" title="MANIFESTE" badge="bg-butter text-ink" />
            </Reveal>

            <Reveal delay={90}>
              <div className="relative mt-10 rounded-[2.5rem] bg-butter/25 p-8 sm:p-12">
                <span
                  aria-hidden
                  className="display pointer-events-none absolute top-2 left-6 text-[6rem] leading-none text-accent/30 select-none"
                >
                  “
                </span>
                <blockquote className="display relative max-w-[30ch] text-[clamp(1.5rem,3vw,2.3rem)] leading-[1.25] font-medium text-ink/90">
                  Mon point de départ ne sera jamais la technologie. Mon point
                  de départ sera toujours le problème.
                </blockquote>
                <p className="mt-6 font-mono text-[0.65rem] tracking-[0.25em] text-ink/60">
                  VLAD LUKYANOV — FONDATEUR
                </p>
                <div className="mt-8">
                  <Link
                    href="/a-propos"
                    className="cta cta-ink inline-flex items-center gap-3 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.15em] uppercase"
                  >
                    Faire connaissance avec le fondateur
                    <span aria-hidden className="cta-arrow">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* § 05 — Contact : gros titre + fiche */}
        <section id="contact" className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-28">
            <Reveal>
              <SectionLabel index="05" title="CONTACT" badge="bg-accent text-paper" />
            </Reveal>

            <div className="mt-12 grid items-start gap-x-16 gap-y-14 lg:grid-cols-[1fr_26rem]">
              <div>
                <Reveal delay={90}>
                  <h2 className="display max-w-[14ch] text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.05] font-medium">
                    Qu’est-ce qui vous{" "}
                    <span className="squiggle">bloque</span>&nbsp;?
                  </h2>
                  <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink/80">
                    Deux lignes suffisent. Réponse en moins d’un jour ouvrable
                    — au pire, vous repartez avec une lecture extérieure
                    honnête de votre situation.
                  </p>
                </Reveal>
                <Reveal delay={170}>
                  <div className="mt-10 space-y-3 font-mono text-sm">
                    <p>
                      <span className="mr-4 text-[0.6rem] tracking-[0.25em] text-ink/50">
                        COURRIEL
                      </span>
                      <a
                        href="mailto:vlukyanov2003@gmail.com"
                        className="link-draw text-ink"
                      >
                        vlukyanov2003@gmail.com
                      </a>
                    </p>
                    <p>
                      <span className="mr-4 text-[0.6rem] tracking-[0.25em] text-ink/50">
                        BASE
                      </span>
                      Montréal, QC — sur place ou à distance
                    </p>
                  </div>
                </Reveal>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
