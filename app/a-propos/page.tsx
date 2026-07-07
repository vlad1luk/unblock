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

/* ✎ À COMPLÉTER : remplace ces entrées par ton vrai parcours.
   Mets `placeholder: false` (ou retire la propriété) quand
   l'entrée est réelle. `actif` remplit le point de la ligne de
   temps en corail. */
const etudes = [
  {
    periode: "20XX — 20XX",
    titre: "Ton programme d’études",
    lieu: "Université ou école, ville",
    placeholder: true,
    actif: false,
  },
  {
    periode: "20XX",
    titre: "Formation ou certification",
    lieu: "Établissement",
    placeholder: true,
    actif: false,
  },
];

const experiences = [
  {
    periode: "2026 — …",
    titre: "Fondateur, Unblock",
    lieu: "Montréal, QC",
    placeholder: false,
    actif: true,
  },
  {
    periode: "20XX — 20XX",
    titre: "Ton rôle précédent",
    lieu: "Entreprise",
    placeholder: true,
    actif: false,
  },
  {
    periode: "20XX — 20XX",
    titre: "Autre expérience pertinente",
    lieu: "Entreprise ou contexte",
    placeholder: true,
    actif: false,
  },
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

function Timeline({
  titre,
  items,
}: {
  titre: string;
  items: typeof experiences;
}) {
  return (
    <div>
      <h3 className="font-mono text-[0.65rem] tracking-[0.3em] text-ink/55">
        {titre}
      </h3>
      <ul className="mt-8 space-y-10 border-l-2 border-rule pl-8">
        {items.map((item) => (
          <li key={item.titre} className="relative">
            <span
              aria-hidden
              className={`absolute top-1 -left-[2.45rem] h-4 w-4 rounded-full border-2 ${
                item.actif
                  ? "border-accent bg-accent"
                  : "border-accent/60 bg-paper"
              }`}
            />
            <p className="font-mono text-[0.65rem] tracking-[0.2em] text-ink/50">
              {item.periode}
            </p>
            <p className="mt-1.5 text-lg font-medium">{item.titre}</p>
            <p className="mt-0.5 text-sm text-ink/60">
              {item.lieu}
              {item.placeholder && (
                <span className="text-ink/40 italic"> — à compléter</span>
              )}
            </p>
          </li>
        ))}
      </ul>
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

            {/* Bande vidéo panoramique.
                ✎ Pour ajouter ta vidéo : dépose le fichier dans /public
                (ex. presentation.mp4) et remplace le <div> ci-dessous par :
                <video
                  controls
                  className="aspect-video w-full rounded-[2rem] bg-ink object-cover md:aspect-[21/9]"
                  src="/presentation.mp4"
                /> */}
            <Reveal delay={280}>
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
            <Reveal delay={340}>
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

        {/* Parcours : lignes de temps à nœuds */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <h2 className="display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.15] font-medium">
                Parcours<span className="text-accent">.</span>
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-x-20 gap-y-16 md:grid-cols-2">
              <Reveal delay={100}>
                <Timeline titre="FORMATION" items={etudes} />
              </Reveal>
              <Reveal delay={190}>
                <Timeline titre="EXPÉRIENCE" items={experiences} />
              </Reveal>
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
