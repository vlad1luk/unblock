"use client";

import { motion } from "motion/react";
import { useState } from "react";

const fields = [
  {
    id: "nom",
    label: "01 — NOM",
    placeholder: "Votre nom",
    autoComplete: "name",
    type: "text",
  },
  {
    id: "courriel",
    label: "02 — COURRIEL",
    placeholder: "vous@entreprise.com",
    autoComplete: "email",
    type: "email",
  },
] as const;

/**
 * Formulaire « fiche de requête » : un faisceau accent parcourt le
 * cadre en continu (.beam-border) et chaque champ trace son
 * soulignement au focus.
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
      className="beam-border relative border border-rule bg-paper"
    >
      <div className="flex items-center justify-between border-b border-rule px-6 py-3">
        <span className="font-mono text-[0.65rem] tracking-[0.25em] text-ink/60">
          REQUÊTE — DIAGNOSTIC GRATUIT
        </span>
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2 w-2 border border-ink/40" />
          <span className="h-2 w-2 border border-ink/40" />
          <span className="h-2 w-2 bg-blueprint" />
        </span>
      </div>

      <form action={submit} className="space-y-7 px-6 py-7">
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
            className="group"
          >
            <label
              htmlFor={field.id}
              className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55"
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
              className="w-full bg-transparent pt-2 pb-2.5 text-base outline-none placeholder:text-ink/35"
            />
            <div className="relative h-px bg-rule">
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-blueprint transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:scale-x-100"
              />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group"
        >
          <label
            htmlFor="message"
            className="font-mono text-[0.6rem] tracking-[0.25em] text-ink/55"
          >
            03 — QU’EST-CE QUI VOUS BLOQUE&nbsp;?
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="Deux lignes suffisent : votre entreprise, le problème."
            className="w-full resize-none bg-transparent pt-2 pb-2.5 text-base outline-none placeholder:text-ink/35"
          />
          <div className="relative h-px bg-rule">
            <span
              aria-hidden
              className="absolute inset-0 origin-left scale-x-0 bg-blueprint transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:scale-x-100"
            />
          </div>
        </motion.div>

        <div>
          <button
            type="submit"
            className="cta cta-solid inline-flex w-full cursor-pointer items-center justify-center gap-3 px-7 py-4 font-mono text-xs font-medium tracking-[0.15em] uppercase"
          >
            {sent ? "Requête préparée ✓" : "Envoyer la requête"}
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
              className="mt-4 text-center font-mono text-[0.65rem] tracking-[0.15em] text-blueprint"
            >
              MERCI — RÉPONSE SOUS 24 H OUVRABLES.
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
