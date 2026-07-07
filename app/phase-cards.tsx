"use client";

import { motion, MotionConfig } from "motion/react";

export type Phase = {
  titre: string;
  tag: string;
  keywords: string[];
};

/* Une couleur de pastille par étape — la petite fantaisie du site. */
const badges = [
  "bg-accent text-paper",
  "bg-butter text-ink",
  "bg-sage text-ink",
  "bg-ink text-paper",
];

/**
 * Étapes de la méthode : quatre cartes rondes reliées par un fil
 * pointillé (desktop). Entrée en cascade, lift + légère rotation au
 * survol, pastille numérotée colorée.
 */
export function PhaseCards({ phases }: { phases: Phase[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        {/* fil pointillé qui relie les étapes */}
        <div
          aria-hidden
          className="absolute top-12 right-16 left-16 hidden border-t-2 border-dashed border-rule xl:block"
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {phases.map((phase, i) => (
            <motion.article
              key={phase.titre}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
              className="relative flex min-h-60 flex-col rounded-3xl border border-rule bg-surface p-7 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.4)]"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full font-mono text-sm font-semibold ${badges[i % badges.length]}`}
              >
                {i + 1}
              </span>

              <h3 className="display mt-auto pt-10 text-3xl font-medium">
                {phase.titre}
                <span className="text-accent">.</span>
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {phase.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-rule px-3 py-1 font-mono text-[0.6rem] tracking-[0.12em] text-ink/70"
                  >
                    {keyword}
                  </span>
                ))}
              </div>

              <p className="mt-6 border-t border-rule pt-4 font-mono text-[0.6rem] tracking-[0.25em] text-ink/50">
                {phase.tag}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
