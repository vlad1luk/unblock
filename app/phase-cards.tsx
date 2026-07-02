"use client";

import { motion, MotionConfig } from "motion/react";
import { useCallback } from "react";

export type Phase = {
  titre: string;
  tag: string;
  keywords: string[];
};

/**
 * Cartes de méthode : entrée en cascade (whileInView, ressort doux),
 * lift de 6 px au survol, spotlight bleu plan qui suit le curseur
 * (variables --mx/--my consommées par .spot-card::after), numéro
 * fantôme en fond et flèche qui avance dans le pied de carte.
 */
export function PhaseCards({ phases }: { phases: Phase[] }) {
  const onMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
            whileHover={{ y: -6 }}
            onMouseMove={onMove}
            className="spot-card group relative flex min-h-60 flex-col overflow-hidden border border-rule bg-paper p-7 transition-colors duration-300 hover:border-blueprint/50"
          >
            <span
              aria-hidden
              className="display pointer-events-none absolute -top-4 right-3 text-[6rem] leading-none font-medium text-ink/5 select-none"
            >
              0{i + 1}
            </span>

            <span className="font-mono text-[0.65rem] tracking-[0.25em] text-blueprint">
              PHASE 0{i + 1}
            </span>

            <h3 className="display mt-auto pt-10 text-3xl font-medium">
              {phase.titre}
              <span className="text-blueprint">.</span>
            </h3>

            <div className="mt-4 flex flex-wrap gap-2">
              {phase.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="border border-rule px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.15em] text-ink/70 uppercase transition-colors duration-300 group-hover:border-ink/30"
                >
                  {keyword}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-baseline justify-between border-t border-rule pt-4 font-mono text-[0.6rem] tracking-[0.25em] text-ink/50">
              <span>{phase.tag}</span>
              <span
                aria-hidden
                className="text-sm text-blueprint transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </MotionConfig>
  );
}
