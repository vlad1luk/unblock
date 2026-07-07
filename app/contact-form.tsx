"use client";

import { motion } from "motion/react";
import { useState } from "react";

const fields = [
  {
    id: "nom",
    label: "VOTRE NOM",
    placeholder: "Marie Tremblay",
    autoComplete: "name",
    type: "text",
  },
  {
    id: "courriel",
    label: "VOTRE COURRIEL",
    placeholder: "vous@entreprise.com",
    autoComplete: "email",
    type: "email",
  },
] as const;

const inputStyles =
  "w-full rounded-2xl border border-rule bg-paper/60 px-4 py-3 text-base outline-none transition-all duration-300 placeholder:text-ink/35 focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15";

/**
 * Fiche de contact : carte ronde, autocollant « GRATUIT » penché en
 * coin, champs qui s'allument doucement au focus.
 *
 * ⚠ L'envoi n'est pas encore branché : `submit` ne transmet rien.
 * Avant la mise en ligne, remplacer le TODO par un vrai envoi
 * (Formspree, Resend ou route API maison).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(formData: FormData) {
    void formData; // TODO : brancher l'envoi réel ici.
    setSent(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl border border-rule bg-surface p-7 shadow-[0_18px_50px_-32px_rgba(0,0,0,0.5)] sm:p-8"
    >
      {/* autocollant penché */}
      <span className="absolute -top-4 right-6 rotate-6 rounded-full bg-butter px-4 py-1.5 font-mono text-[0.65rem] font-semibold tracking-[0.15em] text-ink shadow-sm">
        GRATUIT ✳
      </span>

      <p className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/55">
        DIAGNOSTIC — 30 MINUTES
      </p>

      <form action={submit} className="mt-6 space-y-5">
        {fields.map((field, i) => (
          <motion.div
            key={field.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.15 + i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <label
              htmlFor={field.id}
              className="mb-2 block font-mono text-[0.6rem] tracking-[0.25em] text-ink/55"
            >
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              required
              autoComplete={field.autoComplete}
              placeholder={field.placeholder}
              className={inputStyles}
            />
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <label
            htmlFor="message"
            className="mb-2 block font-mono text-[0.6rem] tracking-[0.25em] text-ink/55"
          >
            QU’EST-CE QUI VOUS BLOQUE&nbsp;?
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Deux lignes suffisent : votre entreprise, le problème."
            className={`${inputStyles} resize-none`}
          />
        </motion.div>

        <div>
          <button
            type="submit"
            className="cta inline-flex w-full cursor-pointer items-center justify-center gap-3 px-7 py-4 font-mono text-xs font-medium tracking-[0.15em] uppercase"
          >
            {sent ? "Requête envoyée ✓" : "Réserver mon diagnostic"}
            {!sent && (
              <span aria-hidden className="cta-arrow">
                →
              </span>
            )}
          </button>
          {sent ? (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 text-center font-mono text-[0.65rem] tracking-[0.15em] text-accent"
            >
              MERCI — RÉPONSE SOUS 24 H OUVRABLES ♥
            </motion.p>
          ) : (
            <p className="mt-4 text-center font-mono text-[0.6rem] tracking-[0.2em] text-ink/50">
              RÉPONSE &lt; 24 H — SANS ENGAGEMENT
            </p>
          )}
        </div>
      </form>
    </motion.div>
  );
}
