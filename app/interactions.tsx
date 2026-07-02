"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Reveal au scroll : ajoute .is-revealed quand le bloc entre dans le
 * viewport. `delay` décale la transition pour les cascades.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      el.classList.add("is-revealed");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/**
 * Fil de lecture : trait de 2 px bleu plan fixé en haut de page,
 * dont la largeur suit la progression du défilement.
 */
export function ReadingProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? doc.scrollTop / max : 0;
      if (ref.current) {
        ref.current.style.transform = `scaleX(${progress})`;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-blueprint"
      style={{ transform: "scaleX(0)" }}
    />
  );
}

/**
 * Carrousel vertical de mots : le mot suivant glisse vers le haut
 * toutes les 2,2 s. Sous prefers-reduced-motion, le premier mot reste.
 */
export function RotatingWord({
  words,
  className = "",
}: {
  words: string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      2200,
    );
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className={`rotator ${className}`}>
      <span
        className="rotator-track"
        style={{ transform: `translateY(-${index * 1.5}em)` }}
      >
        {words.map((word) => (
          <span key={word}>{word}</span>
        ))}
      </span>
    </span>
  );
}

export type TermLine = {
  kind: "cmd" | "out" | "warn" | "done";
  text: string;
};

/**
 * Terminal de diagnostic : quand la fenêtre entre dans le viewport,
 * les commandes se tapent caractère par caractère et les résultats
 * tombent ligne par ligne. Curseur bloc clignotant en fin de frappe.
 */
export function Terminal({ lines }: { lines: TermLine[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ line: 0, char: 0 });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    if (prefersReducedMotion()) {
      const id = window.setTimeout(
        () => setPos({ line: lines.length, char: 0 }),
        0,
      );
      return () => clearTimeout(id);
    }

    let line = 0;
    let char = 0;
    let timer = 0;

    const tick = () => {
      const current = lines[line];
      if (!current) return;

      if (current.kind === "cmd" && char < current.text.length) {
        char += 1;
        setPos({ line, char });
        timer = window.setTimeout(tick, 26);
      } else {
        line += 1;
        char = 0;
        setPos({ line, char });
        timer = window.setTimeout(tick, current.kind === "cmd" ? 420 : 190);
      }
    };

    timer = window.setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [started, lines]);

  const done = pos.line >= lines.length;

  return (
    <div
      ref={ref}
      className="font-mono text-[13px] leading-7 sm:text-sm"
      style={{ minHeight: `${lines.length * 1.75}rem` }}
    >
      {lines.slice(0, pos.line + 1).map((line, i) => {
        const isTyping = i === pos.line;
        if (isTyping && line.kind !== "cmd") return null;
        const text = isTyping ? line.text.slice(0, pos.char) : line.text;
        return (
          <div key={i} className="whitespace-pre-wrap">
            {line.kind === "cmd" && (
              <span className="text-blueprint">${" "}</span>
            )}
            {line.kind === "warn" && (
              <span className="text-blueprint">!{" "}</span>
            )}
            {line.kind === "done" && (
              <span className="text-blueprint">→{" "}</span>
            )}
            <span
              className={
                line.kind === "out"
                  ? "text-ink/60"
                  : line.kind === "done"
                    ? "font-semibold text-blueprint"
                    : "text-ink"
              }
            >
              {text}
            </span>
            {isTyping && !done && (
              <span className="caret text-blueprint">▊</span>
            )}
          </div>
        );
      })}
      {done && (
        <div>
          <span className="text-blueprint">$ </span>
          <span className="caret text-blueprint">▊</span>
        </div>
      )}
    </div>
  );
}


/**
 * Bouton magnétique : l'élément suit légèrement le curseur
 * (±6 px) puis revient en place à la sortie.
 */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${(dx * 0.12).toFixed(1)}px, ${(dy * 0.2).toFixed(1)}px)`;
  }, []);

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block transition-transform duration-300 ease-out"
    >
      {children}
    </div>
  );
}

/**
 * Bloc dépliable animé (grid-template-rows 0fr → 1fr).
 */
export function Expandable({
  label,
  closeLabel,
  children,
}: {
  label: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="link-draw cursor-pointer font-mono text-xs tracking-[0.2em] text-blueprint uppercase"
      >
        {open ? `− ${closeLabel}` : `+ ${label}`}
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}
