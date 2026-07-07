import Link from "next/link";

/**
 * En-tête et pied de page partagés entre l'accueil et « À propos ».
 * Les ancres sont absolues (/#…) pour fonctionner depuis les deux.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="display text-2xl leading-none font-semibold">
            Unblock<span className="text-accent">.</span>
          </span>
          <span className="hidden font-mono text-[0.6rem] tracking-[0.3em] text-ink/60 sm:inline">
            INGÉNIERIE NUMÉRIQUE
          </span>
        </Link>
        <nav className="flex items-center gap-6 font-mono text-[0.65rem] tracking-[0.2em]">
          <Link
            href="/#methode"
            className="link-draw hidden text-ink/70 sm:inline"
          >
            MÉTHODE
          </Link>
          <Link
            href="/#etudes"
            className="link-draw hidden text-ink/70 md:inline"
          >
            ÉTUDES DE CAS
          </Link>
          <Link
            href="/a-propos"
            className="link-draw hidden text-ink/70 sm:inline"
          >
            À PROPOS
          </Link>
          <Link href="/#contact" className="cta px-5 py-2.5 font-medium uppercase">
            Diagnostic gratuit
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-10 gap-y-3 px-6 py-8 font-mono text-[0.65rem] tracking-[0.2em] text-ink/55">
        <span>© 2026 UNBLOCK</span>
        <span>
          FAIT AVEC <span className="text-accent">♥</span> À MONTRÉAL
        </span>
        <span>RÉPONSE &lt; 24 H OUVRABLES</span>
      </div>
    </footer>
  );
}
