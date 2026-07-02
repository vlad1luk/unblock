"use client";

import { AnimatePresence, animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type CasType = {
  id: string;
  meta: string;
  irritant: string;
  calcul: [string, string][];
  total: {
    label: string;
    prefix?: string;
    value: number;
    suffix: string;
    note?: string;
  };
  reponse: string;
  moyens: string[];
};

const ease = [0.22, 1, 0.36, 1] as const;

const panelVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease,
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease } },
};

function CountUp({ value, start }: { value: number; start: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const controls = animate(0, value, {
      duration: reduced ? 0 : 1.1,
      delay: reduced ? 0 : 0.5,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, start]);

  return <>{n.toLocaleString("fr-CA")}</>;
}

/**
 * Dossiers de cas types : sélecteur à gauche, feuille de calcul à
 * droite. Au changement de dossier, le contenu glisse (AnimatePresence),
 * les lignes du calcul se posent une à une comme une addition, et le
 * total se tabule en compteur accent. Chaque dossier suit la chaîne
 * IRRITANT → CALCUL → RÉPONSE — la méthode Unblock en miniature.
 */
export function Dossiers({ cases }: { cases: CasType[] }) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { once: true, margin: "-80px" });
  const current = cases[active];

  return (
    <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[15rem_1fr]">
      {/* sélecteur de dossier */}
      <div
        role="tablist"
        aria-label="Cas types"
        className="flex gap-x-6 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
      >
        {cases.map((c, i) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`flex shrink-0 cursor-pointer items-center gap-3 py-2.5 font-mono text-[0.65rem] tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300 ${
              i === active ? "text-blueprint" : "text-ink/45 hover:text-ink/80"
            }`}
          >
            <span
              aria-hidden
              className={`h-px transition-all duration-500 ${
                i === active ? "w-7 bg-blueprint" : "w-3 bg-ink/30"
              }`}
            />
            Nº 0{i + 1} — {c.id}
          </button>
        ))}
      </div>

      {/* feuille de dossier */}
      <div ref={panelRef} className="border border-rule bg-paper">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule px-6 py-3 sm:px-8">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/60">
            DOSSIER — CAS TYPE Nº 0{active + 1} · {current.meta}
          </span>
          <span className="font-mono text-[0.6rem] tracking-[0.25em] text-blueprint">
            SCÉNARIO REPRÉSENTATIF
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            variants={panelVariants}
            initial="hidden"
            animate={inView ? "show" : "hidden"}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            className="grid gap-x-14 gap-y-10 px-6 py-8 sm:px-8 lg:grid-cols-[1fr_1.1fr]"
          >
            <div>
              <motion.div variants={lineVariants}>
                <p className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55">
                  L’IRRITANT
                </p>
                <p className="mt-3 max-w-[44ch] leading-relaxed text-ink/85">
                  {current.irritant}
                </p>
              </motion.div>

              <motion.div variants={lineVariants} className="mt-9">
                <p className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55">
                  LA RÉPONSE
                </p>
                <p className="mt-3 font-mono text-base font-semibold tracking-[0.1em] text-blueprint">
                  → {current.reponse}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {current.moyens.map((moyen) => (
                    <span
                      key={moyen}
                      className="border border-rule px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.1em] text-ink/70"
                    >
                      {moyen}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            <div>
              <motion.p
                variants={lineVariants}
                className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55"
              >
                LE CALCUL
              </motion.p>
              <div className="mt-4 space-y-2.5">
                {current.calcul.map(([label, value]) => (
                  <motion.div
                    key={label}
                    variants={lineVariants}
                    className="flex items-baseline gap-3 font-mono text-[0.8rem]"
                  >
                    <span className="text-ink/75">{label}</span>
                    <span
                      aria-hidden
                      className="flex-1 border-b border-dotted border-ink/25"
                    />
                    <span>{value}</span>
                  </motion.div>
                ))}
              </div>
              <motion.div
                variants={lineVariants}
                className="mt-5 border-t border-rule pt-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <span className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/70">
                    {current.total.label}
                  </span>
                  <span className="display text-3xl font-medium text-blueprint">
                    {current.total.prefix}
                    <CountUp value={current.total.value} start={inView} />
                    {current.total.suffix}
                  </span>
                </div>
                {current.total.note && (
                  <p className="mt-2 text-right font-mono text-[0.6rem] tracking-[0.15em] text-ink/50">
                    {current.total.note}
                  </p>
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
