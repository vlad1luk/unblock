import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../site-chrome";

export const metadata: Metadata = {
  title: "À propos — Vlad Lukyanov, fondateur d’Unblock",
  description:
    "Le parcours et la façon de travailler de Vlad Lukyanov, fondateur d’Unblock, firme d’ingénierie numérique à Montréal.",
};

const MAILTO =
  "mailto:vlukyanov2003@gmail.com?subject=Diagnostic%20gratuit%20%E2%80%94%20Unblock";

/* ✎ Ajuste les périodes exactes (années précises) au besoin. */
const parcours = [
  {
    periode: "2026 — présent",
    titre: "Fondateur",
    lieu: "Unblock, Montréal",
    type: "Expérience",
  },
  {
    periode: "En cours",
    titre: "Développeur logiciel",
    lieu: "ewool",
    type: "Expérience",
  },
  {
    periode: "En cours",
    titre: "Cofondateur",
    lieu: "Nedexia",
    type: "Expérience",
  },
  {
    periode: "En cours",
    titre: "Baccalauréat en génie logiciel",
    lieu: "École de technologie supérieure (ÉTS), Montréal",
    type: "Formation",
  },
];

const principes = [
  {
    numero: "01",
    titre: "Le problème d’abord",
    texte:
      "Aucune solution n’est proposée avant que le problème soit compris et chiffré. Si la meilleure réponse est de ne rien construire, c’est ce qui sera recommandé.",
  },
  {
    numero: "02",
    titre: "Des résultats mesurables",
    texte:
      "Chaque mandat se termine par un avant / après concret : des heures récupérées, des erreurs éliminées, des décisions prises avec les bons chiffres.",
  },
  {
    numero: "03",
    titre: "Sur le terrain",
    texte:
      "Le diagnostic se fait dans l’entreprise, pas dans une salle de réunion. C’est en regardant le travail se faire qu’on trouve ce qui bloque réellement.",
  },
];

export default function APropos() {
  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <SiteHeader />

      <main id="contenu">
        <section className="band" aria-labelledby="apropos-title">
          <div className="shell">
            <p className="kicker">À propos du fondateur</p>
            <h1 id="apropos-title" className="display page-title">
              Vlad Lukyanov.
            </h1>
            <p className="page-role">Fondateur d’Unblock — Montréal, Québec</p>

            <div className="page-intro">
              <p>
                J’aide les PME à régler les problèmes d’opérations qui leur
                coûtent du temps et de l’argent — avec la bonne solution, pas la
                plus compliquée.
              </p>
              <p>
                Je suis étudiant en génie logiciel à l’ÉTS, à Montréal — et en
                parallèle, développeur chez ewool et cofondateur de Nedexia.
                Cette double vie, entre formation technique rigoureuse et rythme
                d’entreprise réelle, c’est exactement l’angle qu’Unblock met au
                service des PME : quelqu’un qui a les mains dans le code autant
                que dans la compréhension d’un problème d’affaires.
              </p>
            </div>

            <dl className="facts facts--row">
              <div>
                <dt>Base</dt>
                <dd>Montréal — sur place ou à distance</dd>
              </div>
              <div>
                <dt>Courriel</dt>
                <dd>
                  <a href="mailto:vlukyanov2003@gmail.com">
                    vlukyanov2003@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt>Réponse</dt>
                <dd>Moins d’un jour ouvrable</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band band--ink" aria-labelledby="manifesto-title">
          <div className="shell">
            <div className="section-head">
              <p className="kicker">Pourquoi Unblock existe</p>
              <h2 id="manifesto-title" className="display">
                Comprendre d’abord, construire ensuite.
              </h2>
            </div>

            <div className="manifesto">
              <div>
                <p>
                  La plupart des PME n’ont personne pour regarder leurs
                  opérations au complet. Le comptable voit les chiffres. Le
                  fournisseur de logiciel vend son logiciel. L’agence facture
                  des heures de développement. Pendant ce temps, des problèmes
                  que tout le monde connaît restent là des années, parce qu’ils
                  n’appartiennent à personne.
                </p>
                <p>
                  C’est le rôle qu’Unblock vient prendre. J’arrive sans rien
                  d’autre à vendre qu’un diagnostic. On regarde ensemble comment
                  le travail se fait, on met un chiffre sur ce qui coûte cher,
                  puis on décide quoi construire.
                </p>
              </div>
              <div>
                <p>
                  Parfois c’est un logiciel sur mesure ou une automatisation.
                  Parfois c’est une intégration entre deux systèmes qui ne se
                  parlent pas. Et parfois, la meilleure réponse est un processus
                  plus simple, sans une ligne de code.
                </p>
                <p>
                  Je bâtis Unblock un mandat à la fois. Pas de promesses
                  gonflées : des projets livrés, mesurés, et des clients qui
                  peuvent dire concrètement ce que ça a changé.
                </p>
              </div>
            </div>

            <p className="manifesto__signature">
              Vlad Lukyanov — manifeste fondateur, 2026
            </p>
          </div>
        </section>

        <section className="band band--surface" aria-labelledby="parcours-title">
          <div className="shell">
            <h2 id="parcours-title" className="display">
              Parcours.
            </h2>
            <div className="cv">
              {parcours.map((item) => (
                <div key={item.titre} className="cv__row">
                  <div>
                    <p className="cv__title">{item.titre}</p>
                    <p className="cv__place">{item.lieu}</p>
                  </div>
                  <div className="cv__aside">
                    <p className="cv__period">{item.periode}</p>
                    <p className="cv__type">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band" aria-labelledby="principes-title">
          <div className="shell">
            <h2 id="principes-title" className="display">
              Trois principes.
            </h2>
            <ol className="principles">
              {principes.map((principe) => (
                <li key={principe.numero}>
                  <span className="principles__number">{principe.numero}</span>
                  <div>
                    <h3 className="display">{principe.titre}</h3>
                    <p>{principe.texte}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="finale">
          <section aria-labelledby="apropos-contact-title">
            <div className="shell contact">
              <h2 id="apropos-contact-title" className="display">
                Un problème qui vous ralentit? Parlons-en.
              </h2>
              <p className="section-lede">
                Diagnostic gratuit de 30 minutes, chez vous ou à distance. Au
                pire, vous repartez avec une lecture extérieure honnête de votre
                situation.
              </p>
              <a className="btn" href={MAILTO}>
                Réserver un diagnostic gratuit · 30 min
              </a>
              <p className="contact__coords">
                <Link href="/">← Retour à l’accueil</Link>
              </p>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
