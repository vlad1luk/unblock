import type { Metadata } from "next";
import Link from "next/link";
import { ReadingProgress, Reveal } from "../interactions";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "À propos — Vlad Lukyanov, fondateur d'Unblock",
  description:
    "Le parcours et la façon de travailler de Vlad Lukyanov, fondateur d'Unblock, firme d'ingénierie numérique à Montréal.",
};

const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock";

/* ✎ Ajuste les périodes exactes (années précises) au besoin —
   le reste est déjà à jour. `actif` remplit le nœud de la ligne
   de temps en accent ; `type` choisit le badge (EXPÉRIENCE ou
   FORMATION). Garde l'ordre du plus récent au plus ancien. */
const parcours = [
  {
    periode: "2026 — présent",
    titre: "Fondateur",
    lieu: "Unblock, Montréal",
    type: "EXPÉRIENCE",
    actif: true,
  },
  {
    periode: "En cours",
    titre: "Développeur logiciel",
    lieu: "ewool",
    type: "EXPÉRIENCE",
    actif: false,
  },
  {
    periode: "En cours",
    titre: "Co-fondateur",
    lieu: "Nedexia",
    type: "EXPÉRIENCE",
    actif: false,
  },
  {
    periode: "En cours",
    titre: "Baccalauréat en génie logiciel",
    lieu: "École de technologie supérieure (ÉTS), Montréal",
    type: "FORMATION",
    actif: false,
  },
];

/* Trois ancrages du profil — formation, terrain, entrepreneuriat. */
const credentials = [
  { label: "ÉTS MONTRÉAL", detail: "Génie logiciel" },
  { label: "EWOOL", detail: "Développeur" },
  { label: "NEDEXIA", detail: "Co-fondateur" },
];

const principes = [
  {
    numero: "1",
    titre: "Le problème d’abord",
    texte:
      "Aucune solution n’est proposée avant que le problème soit compris et chiffré. Si la meilleure réponse est de ne rien construire, c’est ce qui sera recommandé.",
  },
  {
    numero: "2",
    titre: "Des résultats mesurables",
    texte:
      "Chaque mandat se termine par un avant / après concret : des heures récupérées, des erreurs éliminées, des décisions prises avec les bons chiffres.",
  },
  {
    numero: "3",
    titre: "Sur le terrain",
    texte:
      "Le diagnostic se fait dans l’entreprise, pas dans une salle de réunion. C’est en regardant le travail se faire qu’on trouve ce qui bloque réellement.",
  },
];

function ParcoursBadge({
  item,
  ink = false,
}: {
  item: (typeof parcours)[number];
  ink?: boolean;
}) {
  return (
    <span
      className={`w-fit rounded-full px-2.5 py-0.5 font-mono text-[0.55rem] tracking-[0.15em] uppercase ${
        ink
          ? "bg-paper/15 text-paper/85"
          : item.type === "FORMATION"
            ? "bg-butter/35 text-ink/70"
            : "bg-sage/25 text-ink/70"
      }`}
    >
      {item.type}
    </span>
  );
}

/* Carte du poste actuel : bandeau pleine largeur, encre foncée. */
function ParcoursFeature({ item }: { item: (typeof parcours)[number] }) {
  return (
    <div className="flex flex-col gap-6 rounded-3xl bg-ink p-7 text-paper transition-transform duration-300 hover:-translate-y-1 sm:p-8 md:flex-row md:items-center md:justify-between">
      <div>
        <ParcoursBadge item={item} ink />
        <p className="display mt-4 text-2xl font-medium">{item.titre}</p>
        <p className="mt-1.5 text-sm text-paper/70">{item.lieu}</p>
      </div>
      <span className="shrink-0 font-mono text-[0.65rem] tracking-[0.2em] text-paper/50 uppercase">
        {item.periode}
      </span>
    </div>
  );
}

/* Cartes secondaires : même langage que les « Trois principes ». */
function ParcoursCard({ item }: { item: (typeof parcours)[number] }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-rule bg-surface p-7 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)] transition-transform duration-300 hover:-translate-y-1">
      <ParcoursBadge item={item} />
      <p className="display mt-5 text-xl font-medium">{item.titre}</p>
      <p className="mt-1.5 text-sm text-ink/60">{item.lieu}</p>
      <p className="mt-auto pt-6 font-mono text-[0.6rem] tracking-[0.2em] text-ink/45 uppercase">
        {item.periode}
      </p>
    </div>
  );
}

export default function APropos() {
  return (
    <>
      <ReadingProgress />
      <SiteHeader />

      <main className="flex-1">
        {/* En-tête façon affiche : nom pleine largeur, rôle et
            accroche en contrepoint, puis bande vidéo panoramique */}
        <section>
          <div className="mx-auto max-w-6xl px-6 pt-14 pb-20 lg:pt-20">
            <Reveal>
              <p className="font-mono text-[0.65rem] tracking-[0.3em] text-ink/55">
                À PROPOS — LE FONDATEUR
              </p>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="display mt-10 text-[clamp(2.8rem,8vw,6rem)] leading-[1.0] font-medium">
                <span className="block">Vlad</span>
                <span className="block md:ml-[12%]">
                  Lukyanov<span className="text-accent">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-10 flex flex-wrap items-end justify-between gap-x-16 gap-y-6 border-t border-rule pt-8">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/60 uppercase">
                  Fondateur, Unblock
                  <span className="mx-3 text-accent">⁄</span>
                  Montréal, QC
                </p>
                <p className="max-w-[42ch] text-lg leading-relaxed text-ink/80">
                  J’aide les PME à régler les problèmes d’opérations qui leur
                  coûtent du temps et de l’argent — avec la bonne solution,
                  pas la plus compliquée.
                </p>
              </div>
            </Reveal>

            <Reveal delay={230}>
              <p className="mt-8 max-w-[62ch] leading-relaxed text-ink/75">
                Je suis étudiant en génie logiciel à l’ÉTS, à Montréal — et en
                parallèle, développeur chez ewool et co-fondateur de Nedexia.
                Cette double vie, entre formation technique rigoureuse et
                rythme d’entreprise réelle, c’est exactement l’angle
                qu’Unblock met au service des PME&nbsp;: quelqu’un qui a les
                mains dans le code autant que dans la compréhension d’un
                problème d’affaires.
              </p>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {credentials.map((c) => (
                  <span
                    key={c.label}
                    className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70"
                  >
                    <span aria-hidden className="text-accent">
                      ●
                    </span>
                    {c.label}
                    <span className="text-ink/35">⁄</span>
                    {c.detail}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Bande vidéo panoramique.
                ✎ Pour ajouter ta vidéo : dépose le fichier dans /public
                (ex. presentation.mp4) et remplace le <div> ci-dessous par :
                <video
                  controls
                  className="aspect-video w-full rounded-[2rem] bg-ink object-cover md:aspect-[21/9]"
                  src="/presentation.mp4"
                /> */}
            <Reveal delay={370}>
              <div className="relative mt-12 flex aspect-video flex-col items-center justify-center gap-5 overflow-hidden rounded-[2rem] bg-ink md:aspect-[21/9]">
                <span
                  aria-hidden
                  className="flex h-16 w-16 items-center justify-center rounded-full border border-paper/30 pl-1 text-paper/90 transition-colors duration-300 hover:border-accent"
                >
                  ▶
                </span>
                <p className="font-mono text-[0.6rem] tracking-[0.3em] text-paper/50 uppercase">
                  Présentation vidéo — à venir
                </p>
                <p className="absolute bottom-5 left-7 hidden font-mono text-[0.6rem] tracking-[0.25em] text-paper/40 uppercase sm:block">
                  Vlad Lukyanov — 2026
                </p>
                <p className="absolute right-7 bottom-5 hidden font-mono text-[0.6rem] tracking-[0.25em] text-paper/40 uppercase sm:block">
                  MONTRÉAL, QC
                </p>
              </div>
            </Reveal>

            {/* Fiche express, façon fiche technique */}
            <Reveal delay={430}>
              <dl className="mt-10 grid divide-y divide-rule border-y border-rule font-mono text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-8">
                  <dt className="text-[0.6rem] tracking-[0.25em] text-ink/50">
                    BASE
                  </dt>
                  <dd className="mt-1.5">Montréal — sur place ou à distance</dd>
                </div>
                <div className="py-4 sm:px-8">
                  <dt className="text-[0.6rem] tracking-[0.25em] text-ink/50">
                    COURRIEL
                  </dt>
                  <dd className="mt-1.5">
                    <a
                      href="mailto:vlukyanov2003@gmail.com"
                      className="link-draw"
                    >
                      vlukyanov2003@gmail.com
                    </a>
                  </dd>
                </div>
                <div className="py-4 sm:pl-8">
                  <dt className="text-[0.6rem] tracking-[0.25em] text-ink/50">
                    RÉPONSE
                  </dt>
                  <dd className="mt-1.5">Moins d’un jour ouvrable</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Pourquoi Unblock existe : panneau encre, texte sur deux colonnes */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-10">
            <Reveal>
              <div className="rounded-[2.5rem] bg-ink p-8 text-paper sm:p-14">
                <p className="font-mono text-[0.65rem] tracking-[0.3em] text-paper/50">
                  POURQUOI UNBLOCK EXISTE
                </p>
                <p className="display mt-8 max-w-[24ch] text-[clamp(1.9rem,4vw,3.2rem)] leading-[1.12] font-medium">
                  Comprendre d’abord, construire ensuite
                  <span className="text-accent">.</span>
                </p>

                <div className="mt-12 grid gap-x-14 gap-y-6 leading-relaxed text-paper/75 md:grid-cols-2">
                  <div className="space-y-6">
                    <p>
                      La plupart des PME n’ont personne pour regarder leurs
                      opérations au complet. Le comptable voit les chiffres.
                      Le fournisseur de logiciel vend son logiciel. L’agence
                      facture des heures de développement. Pendant ce temps,
                      des problèmes que tout le monde connaît restent là des
                      années, parce qu’ils n’appartiennent à personne.
                    </p>
                    <p>
                      C’est le rôle qu’Unblock vient prendre. J’arrive sans
                      rien d’autre à vendre qu’un diagnostic. On regarde
                      ensemble comment le travail se fait, on met un chiffre
                      sur ce qui coûte cher, puis on décide quoi construire.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <p>
                      Parfois c’est un logiciel sur mesure ou une
                      automatisation. Parfois c’est une intégration entre deux
                      systèmes qui ne se parlent pas. Et parfois, la meilleure
                      réponse est un processus plus simple, sans une ligne de
                      code.
                    </p>
                    <p>
                      Je bâtis Unblock un mandat à la fois. Pas de promesses
                      gonflées : des projets livrés, mesurés, et des clients
                      qui peuvent dire concrètement ce que ça a changé.
                    </p>
                  </div>
                </div>

                <p className="mt-12 border-t border-paper/15 pt-6 font-mono text-[0.65rem] tracking-[0.25em] text-paper/50">
                  VLAD LUKYANOV — MANIFESTE FONDATEUR, 2026
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Parcours : bandeau du poste actuel + grille de cartes */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <h2 className="display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] font-medium">
                Parcours<span className="text-accent">.</span>
              </h2>
            </Reveal>

            <div className="mt-10 space-y-5">
              <Reveal delay={100}>
                <ParcoursFeature item={parcours[0]} />
              </Reveal>

              <div className="grid gap-5 sm:grid-cols-3">
                {parcours.slice(1).map((item, i) => (
                  <Reveal key={item.titre} delay={190 + i * 90}>
                    <ParcoursCard item={item} />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Principes : cartes à grands numéraux fantômes */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <h2 className="display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] font-medium">
                Trois principes<span className="text-accent">.</span>
              </h2>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {principes.map((principe, i) => (
                <Reveal key={principe.numero} delay={100 + i * 90}>
                  <div className="relative h-full overflow-hidden rounded-3xl border border-rule bg-surface p-8 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)]">
                    <span
                      aria-hidden
                      className="display pointer-events-none absolute -top-10 -right-2 text-[9rem] leading-none font-medium text-accent/10 select-none"
                    >
                      {principe.numero}
                    </span>
                    <h3 className="display relative mt-16 text-2xl font-medium">
                      {principe.titre}
                    </h3>
                    <p className="relative mt-3 leading-relaxed text-ink/70">
                      {principe.texte}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Invitation : bandeau corail */}
        <section>
          <div className="mx-auto max-w-6xl px-6 pt-4 pb-24">
            <Reveal>
              <div className="flex flex-col items-start gap-8 rounded-[2.5rem] bg-accent p-8 text-paper sm:p-14 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="display max-w-[18ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                    Un problème qui vous ralentit&nbsp;? Parlons-en.
                  </h2>
                  <p className="mt-4 max-w-[44ch] leading-relaxed text-paper/80">
                    Diagnostic gratuit de 30 minutes, chez vous ou à distance.
                    Au pire, vous repartez avec une lecture extérieure honnête
                    de votre situation.
                  </p>
                </div>
                <a
                  href={MAILTO}
                  className="cta cta-ink inline-flex shrink-0 items-center gap-3 px-7 py-4 font-mono text-xs font-medium tracking-[0.15em] uppercase"
                >
                  Diagnostic gratuit
                  <span aria-hidden className="cta-arrow">
                    →
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-10 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                <Link href="/" className="link-draw text-ink/60">
                  ← Retour à l’accueil
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
