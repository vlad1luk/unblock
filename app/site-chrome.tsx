import Link from "next/link";

const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell site-header__inner">
        <Link href="/" className="brand" aria-label="Unblock — Accueil">
          <i aria-hidden="true" />
          Unblock
        </Link>

        <nav className="site-nav" aria-label="Navigation principale">
          <Link href="/#methode">Méthode</Link>
          <Link href="/#cas-types">Cas types</Link>
          <Link href="/a-propos">Fondateur</Link>
          <a className="btn btn--small" href={MAILTO}>
            Diagnostic gratuit
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <span>© 2026 Unblock — Firme d’ingénierie numérique</span>
        <span>Montréal, Québec</span>
        <Link href="/a-propos">À propos du fondateur</Link>
      </div>
    </footer>
  );
}
