import Link from "next/link";
import { RepresentativeCases } from "./case-types";
import { MethodFlow } from "./method-flow";
import { RealCaseDraft } from "./real-case-draft";
import { SignatureFlow } from "./schematic";
import { SiteFooter, SiteHeader } from "./site-chrome";

const EMAIL = "vlukyanov2003@gmail.com";
const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock&body=Bonjour%20Vlad%2C%0A%0AVoici%20ce%20qui%20ralentit%20notre%20entreprise%20%3A%0A";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <SiteHeader />

      <main id="contenu">
        <section className="band band--ink hero" aria-labelledby="hero-title">
          <div className="shell">
            <p className="kicker">Firme d’ingénierie numérique — Montréal</p>
            <h1 id="hero-title" className="display hero__title">
              On <em>débloque</em> ce qui ralentit votre entreprise.
            </h1>
            <p className="hero__lede">
              Logiciel sur mesure, automatisation, agent IA ou meilleur
              processus : Unblock part de votre problème, jamais de la
              technologie — et se juge sur le résultat mesuré.
            </p>
            <div className="hero__actions">
              <a className="btn" href={MAILTO}>
                Réserver un diagnostic gratuit · 30 min
              </a>
              <a className="link link--quiet" href="#methode">
                Voir la méthode
              </a>
            </div>
          </div>

          <div className="shell shell--wide">
            <SignatureFlow />
          </div>
        </section>

        <section
          id="positionnement"
          className="band"
          aria-labelledby="position-title"
        >
          <div className="shell">
            <div className="section-head">
              <h2 id="position-title" className="display">
                Le problème d’abord. L’outil ensuite.
              </h2>
              <p className="section-lede">
                Unblock ne vend ni des heures, ni une technologie. La
                distinction, noir sur blanc :
              </p>
            </div>

            <div className="contrast">
              <div className="contrast__col contrast__col--not">
                <h3>Ce qu’Unblock n’est pas</h3>
                <ul>
                  <li>Une agence qui vend des heures de développement.</li>
                  <li>
                    Une entreprise d’IA qui cherche où placer sa technologie.
                  </li>
                </ul>
              </div>
              <div className="contrast__col">
                <h3>Ce qu’Unblock est</h3>
                <ul>
                  <li>
                    Une firme d’ingénierie numérique qui part du problème de
                    votre PME.
                  </li>
                  <li>
                    Un partenaire jugé sur un résultat mesurable — logiciel sur
                    mesure, automatisation, agent IA, intégration ou meilleur
                    processus, selon ce que le problème demande.
                  </li>
                </ul>
              </div>
            </div>

            <p className="contrast__rule display">
              Peu importe l’outil : ce qui compte, c’est le résultat pour
              l’entreprise.
            </p>
          </div>
        </section>

        <section
          id="methode"
          className="band band--surface"
          aria-labelledby="method-title"
        >
          <div className="shell">
            <div className="section-head">
              <h2 id="method-title" className="display">
                Quatre phases. Une seule mesure de succès.
              </h2>
              <p className="section-lede">
                La même séquence pour chaque mandat — du premier échange au
                résultat documenté.
              </p>
            </div>
            <MethodFlow />
          </div>
        </section>

        <section id="cas-types" className="band" aria-labelledby="cases-title">
          <div className="shell">
            <div className="section-head">
              <h2 id="cases-title" className="display">
                Un irritant, ça se calcule.
              </h2>
              <p className="section-lede">
                Trois scénarios représentatifs de PME québécoises. Ce ne sont
                pas encore des études de cas clients — le premier arrive juste
                en dessous.
              </p>
            </div>
            <RepresentativeCases />
          </div>
        </section>

        <section
          className="band band--tight"
          aria-labelledby="real-case-title"
        >
          <div className="shell">
            <RealCaseDraft />
          </div>
        </section>

        <section className="band band--ink quote-band" aria-label="Citation du fondateur">
          <div className="shell">
            <blockquote>
              <p className="display">
                « Mon point de départ ne sera jamais la technologie. Mon point
                de départ sera toujours le problème. »
              </p>
              <cite>Vlad Lukyanov — fondateur d’Unblock</cite>
            </blockquote>
          </div>
        </section>

        <section
          id="fondateur"
          className="band band--surface"
          aria-labelledby="founder-title"
        >
          <div className="shell founder">
            <div>
              <div className="section-head">
                <h2 id="founder-title" className="display">
                  Comprendre l’entreprise avant de construire quoi que ce soit.
                </h2>
              </div>
              <p className="founder__copy">
                Vlad Lukyanov a fondé Unblock autour d’un réflexe simple :
                observer le travail réel, identifier le goulot, puis choisir
                l’intervention la plus utile — même quand c’est la plus modeste.
                Sa formation en génie logiciel à l’ÉTS, son travail de
                développement chez ewool et la cofondation de Nedexia lui
                donnent la rigueur pour livrer; la conversation, elle, reste
                centrée sur votre entreprise.
              </p>
              <Link className="link" href="/a-propos">
                En savoir plus sur le fondateur
              </Link>
            </div>

            <dl className="facts">
              <div>
                <dt>Formation</dt>
                <dd>Génie logiciel — ÉTS, Montréal</dd>
              </div>
              <div>
                <dt>Terrain</dt>
                <dd>Développement logiciel — ewool</dd>
              </div>
              <div>
                <dt>Entrepreneuriat</dt>
                <dd>Cofondateur — Nedexia</dd>
              </div>
            </dl>
          </div>
        </section>

        <div className="finale">
          <section id="credibilite" aria-labelledby="credibility-title">
            <div className="shell">
              <div className="section-head">
                <h2 id="credibility-title" className="display">
                  Pas de théâtre de crédibilité.
                </h2>
                <p className="section-lede">
                  Unblock démarre. Plutôt qu’un mur de logos ou des témoignages
                  de complaisance, voici des engagements que vous pouvez
                  vérifier dès le premier échange.
                </p>
              </div>

              <div className="proof">
                <div className="proof__row">
                  <p className="proof__figure display">0 $</p>
                  <p className="proof__text">
                    Le premier échange est un diagnostic gratuit de 30 minutes,
                    sans engagement, sur place ou à distance.
                  </p>
                </div>
                <div className="proof__row">
                  <p className="proof__figure display">Option zéro</p>
                  <p className="proof__text">
                    Le cadrage inclut toujours l’option de ne rien construire.
                    Si le jeu n’en vaut pas la chandelle, on vous le dit.
                  </p>
                </div>
                <div className="proof__row">
                  <p className="proof__figure display">2 à 6 semaines</p>
                  <p className="proof__text">
                    Chaque mandat est livré à portée fixe — un périmètre clair,
                    une échéance claire.
                  </p>
                </div>
                <div className="proof__row proof__row--resolved">
                  <p className="proof__figure display">Avant / après</p>
                  <p className="proof__text">
                    Le résultat est mesuré et documenté. C’est là-dessus
                    qu’Unblock se juge — pas sur les heures facturées.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="contact" aria-labelledby="contact-title">
            <div className="shell contact">
              <h2 id="contact-title" className="display">
                Commençons par ce qui vous ralentit.
              </h2>
              <p className="section-lede">
                Deux lignes suffisent : votre entreprise, et le problème. Vlad
                vous répond directement — sans formulaire, sans séquence de
                vente.
              </p>
              <a className="btn" href={MAILTO}>
                Réserver un diagnostic gratuit · 30 min
              </a>
              <p className="contact__coords">
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <span aria-hidden="true">·</span>
                <span>Montréal, Québec</span>
                <span aria-hidden="true">·</span>
                <span>Sur place ou à distance</span>
              </p>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
