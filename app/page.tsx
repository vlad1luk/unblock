import {
  Expandable,
  Magnetic,
  ReadingProgress,
  Reveal,
  RotatingWord,
  Terminal,
  type TermLine,
} from "./interactions";
import { ContactForm } from "./contact-form";
import { Dossiers, type CasType } from "./dossiers";
import { PhaseCards, type Phase } from "./phase-cards";
import { Schematic } from "./schematic";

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

const terminalLines: TermLine[] = [
  { kind: "cmd", text: "unblock diagnostic --sur-place" },
  { kind: "out", text: "  lecture des opérations .......... OK" },
  { kind: "out", text: "  entrevues avec l’équipe ......... OK" },
  { kind: "out", text: "  cartographie des flux ........... OK" },
  { kind: "warn", text: "saisie double Excel ↔ ERP        ~14 h/sem" },
  { kind: "warn", text: "commandes retapées trois fois    erreurs récurrentes" },
  { kind: "warn", text: "aucune visibilité sur la prod    décisions à l’aveugle" },
  { kind: "done", text: "3 goulots identifiés — cadrage chiffré remis" },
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

/* Le manifeste, version condensée — disponible en dépliant. */
const manifeste = [
  "Je ne veux pas bâtir une entreprise qui vend de l’IA. Je veux bâtir une entreprise qui résout les problèmes les plus importants des PME. Mon point de départ ne sera jamais la technologie : je veux comprendre comment une entreprise fonctionne, ce qui la ralentit, ce qui lui coûte de l’argent — puis concevoir la meilleure solution possible.",
  "Parfois ce sera un logiciel sur mesure, une automatisation, un agent IA, une intégration. Parfois, simplement un meilleur processus. Peu importe la technologie : ce qui m’intéresse, c’est le résultat.",
  "Je commence seul, sur le terrain, auprès des PME de Montréal. Chaque projet doit nous rendre meilleurs. Et si un jour quelqu’un demande qui est capable de comprendre son entreprise et de bâtir exactement ce qu’il lui faut, je veux que mon nom fasse partie des réponses.",
];

const casTypes: CasType[] = [
  {
    id: "DISTRIBUTION",
    meta: "12 EMPLOYÉS",
    irritant:
      "Les commandes arrivent par courriel, sont retapées dans Excel, puis retapées dans le système comptable. Trois saisies pour une seule commande.",
    calcul: [
      ["ressaisie par commande", "≈ 12 min"],
      ["commandes / semaine", "≈ 45"],
      ["temps perdu / semaine", "≈ 9 h"],
      ["9 h × 30 $/h × 48 sem", ""],
    ],
    total: {
      label: "COÛT ANNUEL ESTIMÉ",
      prefix: "≈ ",
      value: 12960,
      suffix: " $",
      note: "+ erreurs de livraison, non chiffrées",
    },
    reponse: "INTÉGRATION + AUTOMATISATION",
    moyens: [
      "courriel → système, sans ressaisie",
      "confirmation client automatique",
      "livré en semaines",
    ],
  },
  {
    id: "MANUFACTURE",
    meta: "18 EMPLOYÉS",
    irritant:
      "La production se pilote au tableau blanc. Les retards se découvrent quand le client appelle.",
    calcul: [
      ["retards découverts trop tard", "≈ 3 / sem"],
      ["gestion de crise / semaine", "≈ 5 h"],
      ["5 h × 45 $/h × 48 sem", ""],
    ],
    total: {
      label: "COÛT ANNUEL ESTIMÉ",
      prefix: "≈ ",
      value: 10800,
      suffix: " $",
      note: "+ commandes perdues, non chiffrées",
    },
    reponse: "TABLEAU DE BORD TEMPS RÉEL",
    moyens: [
      "état de chaque job en direct",
      "alerte avant le retard",
      "écran d’atelier",
    ],
  },
  {
    id: "SERVICES",
    meta: "8 EMPLOYÉS",
    irritant:
      "Chaque soumission se bâtit à la main en trois heures. Les demandes s’empilent — la moitié reste sans réponse.",
    calcul: [
      ["temps par soumission", "≈ 3 h"],
      ["demandes / mois", "≈ 30"],
      ["restées sans réponse", "≈ 50 %"],
    ],
    total: {
      label: "SOUMISSIONS JAMAIS ENVOYÉES",
      prefix: "≈ ",
      value: 15,
      suffix: " / mois",
      note: "chaque soumission non envoyée = contrat offert au concurrent",
    },
    reponse: "AGENT IA + GABARITS",
    moyens: [
      "brouillon de soumission en 20 min",
      "aucune demande échappée",
      "relances automatiques",
    ],
  },
];

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-ink/60">
      <span className="text-blueprint">§&nbsp;{index}</span>
      <span>{title}</span>
      <span aria-hidden className="rule-draw h-px flex-1 bg-ink/30" />
    </div>
  );
}

function CtaDiagnostic({ solid = false }: { solid?: boolean }) {
  return (
    <Magnetic>
      <a
        href={MAILTO}
        className={`cta ${solid ? "cta-solid" : ""} inline-flex items-center gap-3 px-7 py-4 font-mono text-xs font-medium tracking-[0.15em] uppercase`}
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
    <div
      aria-hidden
      className="marquee overflow-hidden border-y border-rule py-3"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((half) => (
          <div
            key={half}
            className="flex items-center font-mono text-xs tracking-[0.25em] text-ink/70"
          >
            {marqueeItems.map((item) => (
              <span key={item} className="flex items-center">
                <span className="px-6">{item}</span>
                <span className="text-blueprint">⁄</span>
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

      {/* En-tête fixe, papier translucide */}
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <a href="#" className="flex items-baseline gap-3">
            <span className="display text-2xl font-semibold leading-none">
              Unblock
            </span>
            <span className="hidden font-mono text-[0.6rem] tracking-[0.3em] text-ink/60 sm:inline">
              INGÉNIERIE NUMÉRIQUE
            </span>
          </a>
          <nav className="flex items-center gap-7 font-mono text-[0.65rem] tracking-[0.2em]">
            <a href="#methode" className="link-draw hidden text-ink/70 sm:inline">
              MÉTHODE
            </a>
            <a href="#manifeste" className="link-draw hidden text-ink/70 sm:inline">
              MANIFESTE
            </a>
            <a
              href="#contact"
              className="cta cta-solid px-4 py-2 font-medium uppercase"
            >
              Diagnostic gratuit
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* § 00 — Hero façon affiche : titre pleine largeur à ligne
            décalée, bande de flux panoramique, rangée d'action. */}
        <section className="relative">
          <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20">
            {/* <Reveal>
              <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 font-mono text-[0.65rem] tracking-[0.3em] text-ink/60">
                <span>FIRME D’INGÉNIERIE NUMÉRIQUE — MONTRÉAL, QC</span>
                <span>DOSSIER Nº 001 — RÉPONSE &lt; 24 H</span>
              </div>
            </Reveal> */}

            <Reveal delay={90}>
              <h1 className="display mt-10 text-[clamp(2.7rem,7vw,5.4rem)] leading-[1.02] font-medium">
                <span className="block">On débloque ce qui</span>
                <span className="block md:ml-[14%]">
                  ralentit votre entreprise
                  <span className="text-blueprint">.</span>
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
                <span className="text-blueprint">ƒ</span>(problème) →{" "}
                <RotatingWord
                  words={solutions}
                  className="font-semibold text-blueprint"
                />
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-8 border-t border-rule pt-8">
                <div>
                  <p className="hidden font-mono text-sm text-ink/80 md:block">
                    <span className="text-blueprint">ƒ</span>(problème) →{" "}
                    <RotatingWord
                      words={solutions}
                      className="font-semibold text-blueprint"
                    />
                  </p>
                  <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-ink/80">
                    Diagnostic d’ingénieur, solution sur mesure. Le point de
                    départ est toujours votre problème — jamais la
                    technologie.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <CtaDiagnostic solid />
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

        {/* § 01 — Symptômes : le terminal de diagnostic */}
        <section id="symptomes" className="border-b border-rule">
          <div className="mx-auto grid max-w-6xl items-center gap-x-16 gap-y-12 px-6 py-24 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <Reveal>
                <SectionLabel index="01" title="SYMPTÔMES" />
              </Reveal>
              <Reveal delay={90}>
                <h2 className="display mt-10 max-w-[18ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                  Vous le vivez déjà. Vous ne l’avez juste pas encore chiffré.
                </h2>
                <p className="mt-6 max-w-[50ch] leading-relaxed text-ink/80">
                  Les heures perdues en double saisie, les commandes retapées,
                  les décisions prises sans données : chaque irritant a un coût
                  mensuel précis. Mon travail commence par le mesurer — chez
                  vous, sur le terrain.
                </p>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <div className="border border-rule bg-paper shadow-[8px_8px_0_0_var(--rule)]">
                <div className="flex items-center justify-between border-b border-rule px-4 py-2.5">
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-ink/60">
                    UNBLOCK — DIAGNOSTIC.LOG
                  </span>
                  <span aria-hidden className="flex gap-1.5">
                    <span className="h-2 w-2 border border-ink/40" />
                    <span className="h-2 w-2 border border-ink/40" />
                    <span className="h-2 w-2 bg-blueprint" />
                  </span>
                </div>
                <div className="px-5 py-5">
                  <Terminal lines={terminalLines} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* § 02 — Méthode : quatre cartes, mots-clés seulement */}
        <section id="methode" className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <SectionLabel index="02" title="MÉTHODE" />
            </Reveal>

            <div className="mt-14">
              <PhaseCards phases={etapes} />
            </div>

            <Reveal delay={100}>
              <p className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-mono text-[0.65rem] tracking-[0.2em] text-ink/60 uppercase">
                <span>Option «&nbsp;ne rien construire&nbsp;» incluse</span>
                <span aria-hidden className="text-blueprint">
                  ⁄
                </span>
                <span>Jugé sur le résultat — pas les heures</span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* § 03 — Ce qu'on règle : cas types chiffrés, façon dossiers */}
        <section id="solutions" className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <SectionLabel index="03" title="CE QU’ON RÈGLE" />
            </Reveal>

            <Reveal delay={90}>
              <h2 className="display mt-10 max-w-[20ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                Un irritant, ça se calcule
                <span className="text-blueprint">.</span>
              </h2>
            </Reveal>

            <div className="mt-12">
              <Dossiers cases={casTypes} />
            </div>

            <Reveal delay={120}>
              <p className="mt-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 font-mono text-[0.65rem] tracking-[0.2em] text-ink/55 uppercase">
                <span>
                  Cas types représentatifs — pas encore des études de cas
                  clients
                </span>
                <a href="#contact" className="link-draw text-blueprint">
                  Chiffrer votre irritant → diagnostic gratuit
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        {/* § 04 — Manifeste : bande discrète, texte intégral replié */}
        <section id="manifeste" className="border-b border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Reveal>
              <SectionLabel index="04" title="MANIFESTE" />
            </Reveal>
            <Reveal delay={90}>
              <div className="mt-10 flex flex-wrap items-baseline justify-between gap-x-16 gap-y-6">
                <blockquote className="max-w-[46ch] font-serif text-xl leading-relaxed text-ink/85 italic sm:text-2xl">
                  «&nbsp;Mon point de départ ne sera jamais la technologie.
                  Mon point de départ sera toujours le problème.&nbsp;»
                </blockquote>
                <p className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/60">
                  VLAD LUKYANOV — FONDATEUR
                </p>
              </div>
            </Reveal>
            {/* <Reveal delay={150}>
              <div className="mt-8">
                <Expandable
                  label="Lire le manifeste complet"
                  closeLabel="Replier"
                >
                  <div className="max-w-3xl pt-8">
                    {manifeste.map((alinea) => (
                      <p
                        key={alinea.slice(0, 24)}
                        className="border-l border-rule py-3 pl-6 leading-relaxed text-ink/80"
                      >
                        {alinea}
                      </p>
                    ))}
                  </div>
                </Expandable>
              </div>
            </Reveal> */}
          </div>
        </section>

        {/* § 05 — Contact : gros titre + fiche de requête */}
        <section id="contact">
          <div className="mx-auto max-w-6xl px-6 py-28">
            <Reveal>
              <SectionLabel index="05" title="CONTACT" />
            </Reveal>

            <div className="mt-12 grid items-start gap-x-16 gap-y-14 lg:grid-cols-[1fr_26rem]">
              <div>
                <Reveal delay={90}>
                  <h2 className="display max-w-[14ch] text-[clamp(2.4rem,6vw,4.6rem)] leading-[1.05] font-medium">
                    Qu’est-ce qui vous bloque&nbsp;?
                  </h2>
                  <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ink/80">
                    Deux lignes suffisent. Réponse en moins d’un jour ouvrable
                    — au pire, vous repartez avec une lecture extérieure
                    honnête de votre situation.
                  </p>
                </Reveal>
                {/* <Reveal delay={170}>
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
                </Reveal> */}
              </div>

              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-3 px-6 py-8 font-mono text-[0.65rem] tracking-[0.2em] text-ink/55">
          <span>© 2026 UNBLOCK — FIRME D’INGÉNIERIE NUMÉRIQUE</span>
          <span>MONTRÉAL, QUÉBEC — 45.5019° N / 73.5674° O</span>
          <span>CONÇU ET BÂTI À MONTRÉAL</span>
        </div>
      </footer>
    </>
  );
}
