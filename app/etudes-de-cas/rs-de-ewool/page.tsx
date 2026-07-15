import type { Metadata } from "next";
import Link from "next/link";
import { ReadingProgress, Reveal } from "../../interactions";
import { SiteFooter, SiteHeader } from "../../site-chrome";

export const metadata: Metadata = {
  title: "Étude de cas — Traçabilité documentaire RS&DE | Unblock",
  description:
    "Comment un système de classement automatique a rendu traçable, en quelques secondes, toute la correspondance liée aux projets de recherche d'une entreprise technologique — pour ses crédits d'impôt RS&DE.",
};

const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock";

export default function EtudeRsDeEwool() {
  return (
    <>
      <ReadingProgress />
      <SiteHeader />

      <main className="flex-1">
        {/* En-tête */}
        <section>
          <div className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20">
            <Reveal>
              <p className="font-mono text-[0.65rem] tracking-[0.3em] text-ink/55">
                ÉTUDE DE CAS
              </p>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="display mt-8 max-w-[22ch] text-[clamp(2.1rem,5vw,3.6rem)] leading-[1.1] font-medium">
                Automatiser la traçabilité documentaire pour les crédits
                RS&DE<span className="text-accent">.</span>
              </h1>
            </Reveal>

            <Reveal delay={170}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <span className="rounded-full bg-sage/25 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase">
                  ewool
                </span>
                <span className="rounded-full bg-butter/35 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase">
                  Crédits RS&DE
                </span>
                <span className="rounded-full bg-accent/10 px-4 py-1.5 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase">
                  Intégration + automatisation
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contexte + diagnostic */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
              <Reveal>
                <div>
                  <h2 className="font-mono text-[0.65rem] tracking-[0.3em] text-accent">
                    LE CONTEXTE
                  </h2>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-ink/80">
                    Une entreprise en développement technologique devait
                    démontrer, pour ses crédits d’impôt RS&DE, l’ensemble des
                    échanges et des pièces jointes liés à chaque projet de
                    recherche. Un travail habituellement manuel, dispersé
                    entre courriels et fichiers, et long à reconstituer au
                    moment d’un audit gouvernemental.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={110}>
                <div>
                  <h2 className="font-mono text-[0.65rem] tracking-[0.3em] text-accent">
                    LE DIAGNOSTIC
                  </h2>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-ink/80">
                    Le problème n’était pas un manque d’outils, mais l’absence
                    de lien entre la correspondance quotidienne et le suivi de
                    projet. Chaque courriel pertinent existait déjà — rien ne
                    le rattachait automatiquement à son projet de recherche.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Solution : panneau encre */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Reveal>
              <div className="rounded-[2.5rem] bg-ink p-8 text-paper sm:p-14">
                <p className="font-mono text-[0.65rem] tracking-[0.3em] text-paper/50">
                  LA SOLUTION
                </p>
                <p className="display mt-6 max-w-[32ch] text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.25] font-medium">
                  Un code de projet dans l’objet du courriel, et tout se
                  classe tout seul.
                </p>
                <div className="mt-10 grid gap-x-14 gap-y-6 leading-relaxed text-paper/75 md:grid-cols-2">
                  <p>
                    Un système développé en Python détecte un code de projet
                    directement dans l’objet du courriel — par exemple{" "}
                    <code className="rounded bg-paper/10 px-1.5 py-0.5 font-mono text-[0.85em]">
                      #QWE1
                    </code>{" "}
                    pour un projet de batterie autonome — et classe
                    automatiquement le courriel, avec ses pièces jointes, dans
                    le bon dossier de suivi.
                  </p>
                  <p>
                    Toute la correspondance liée à un projet de R&D devient
                    traçable en quelques secondes, plutôt qu’en plusieurs
                    heures de recherche manuelle dans des boîtes de courriel.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Résultat */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Reveal>
              <h2 className="font-mono text-[0.65rem] tracking-[0.3em] text-accent">
                LE RÉSULTAT
              </h2>
              <blockquote className="display mt-6 max-w-[36ch] border-l-2 border-accent pl-6 text-[clamp(1.3rem,2.6vw,1.8rem)] leading-[1.35] font-medium text-ink/90 italic">
                « Jamais vu un système de traçabilité aussi précis pour ce
                type de dossier. »
              </blockquote>
              <p className="mt-4 font-mono text-[0.6rem] tracking-[0.2em] text-ink/50 uppercase">
                — L’agent du gouvernement responsable de l’audit
              </p>
            </Reveal>
          </div>
        </section>

        {/* Témoignage — attribué, en texte */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <Reveal>
              <div className="relative rounded-3xl border border-rule bg-surface p-8 sm:p-12">
                <span
                  aria-hidden
                  className="display pointer-events-none absolute top-4 left-7 text-[5rem] leading-none text-accent/25 select-none"
                >
                  “
                </span>
                <blockquote className="display relative max-w-[42ch] text-[clamp(1.3rem,2.6vw,1.9rem)] leading-[1.35] font-medium text-ink/90">
                  Vlad s’est distingué par sa rigueur, son autonomie et la
                  qualité constante de son travail.
                </blockquote>
                <p className="mt-6 font-mono text-[0.65rem] tracking-[0.2em] text-ink/55 uppercase">
                  Alain Desmeules
                  <span className="mx-2 text-accent">⁄</span>
                  Président exécutif du conseil, ewool
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Attribution — visible, non négociable */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <Reveal>
              <div className="rounded-2xl border border-rule bg-butter/20 p-6 sm:p-8">
                <p className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55">
                  À PROPOS DE CE PROJET
                </p>
                <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-ink/75 italic">
                  Ce projet a été réalisé par Vlad Lukyanov à titre de
                  développeur chez ewool — il ne s’agit pas d’un mandat
                  Unblock. Il est présenté ici avec l’autorisation de la
                  direction, à titre d’exemple concret de la méthode
                  diagnostic-first appliquée en contexte réel.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Invitation */}
        <section className="border-t border-rule">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <Reveal>
              <div className="flex flex-col items-start gap-8 rounded-[2.5rem] bg-accent p-8 text-paper sm:p-14 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="display max-w-[18ch] text-[clamp(1.9rem,3.6vw,2.9rem)] leading-[1.12] font-medium">
                    Un dossier documentaire à démêler chez vous&nbsp;?
                  </h2>
                  <p className="mt-4 max-w-[44ch] leading-relaxed text-paper/80">
                    Diagnostic gratuit de 30 minutes, chez vous ou à distance.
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
                <Link href="/#etudes" className="link-draw text-ink/60">
                  ← Toutes les études de cas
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
