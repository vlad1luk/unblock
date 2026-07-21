const cases = [
  {
    sector: "Distribution",
    meta: "PME de distribution · 12 employés",
    hook: "La même commande saisie trois fois.",
    figure: "≈ 13 000 $ / an",
    irritant:
      "Les commandes arrivent par courriel, sont retapées dans Excel, puis dans le système comptable. Trois saisies pour une seule commande — et des erreurs de livraison à chaque distraction.",
    calculation: [
      ["Ressaisie par commande", "≈ 12 min"],
      ["Commandes par semaine", "≈ 45"],
      ["Temps perdu par semaine", "≈ 9 h"],
    ],
    total: "≈ 13 000 $ / an",
    totalNote: "sans compter les erreurs de livraison",
    response: "Intégration et automatisation",
    means: [
      "Du courriel au système, sans ressaisie",
      "Confirmation client envoyée automatiquement",
      "Livré en quelques semaines, à portée fixe",
    ],
  },
  {
    sector: "Manufacture",
    meta: "Atelier manufacturier · 18 employés",
    hook: "Les retards découverts quand le client appelle.",
    figure: "≈ 10 800 $ / an",
    irritant:
      "La production se pilote au tableau blanc. Personne ne voit un retard avant que le client ne le signale — et chaque appel déclenche une gestion de crise.",
    calculation: [
      ["Retards découverts trop tard", "≈ 3 / semaine"],
      ["Gestion de crise", "≈ 5 h / semaine"],
      ["5 h × 45 $ / h × 48 semaines", ""],
    ],
    total: "≈ 10 800 $ / an",
    totalNote: "sans compter les commandes perdues",
    response: "Tableau de bord temps réel",
    means: [
      "L’état de chaque commande, en direct",
      "Une alerte avant le retard, pas après",
      "Un écran d’atelier visible par l’équipe",
    ],
  },
  {
    sector: "Services",
    meta: "Firme de services · 8 employés",
    hook: "Trois heures par soumission, la moitié sans réponse.",
    figure: "15 soumissions / mois",
    irritant:
      "Chaque soumission se bâtit à la main en trois heures. Les demandes s’empilent, et la moitié reste sans réponse — du revenu qui part chez le concurrent.",
    calculation: [
      ["Temps par soumission", "≈ 3 h"],
      ["Demandes par mois", "≈ 30"],
      ["Restées sans réponse", "≈ 50 %"],
    ],
    total: "15 soumissions / mois",
    totalNote: "jamais envoyées, faute de temps",
    response: "Agent IA et gabarits",
    means: [
      "Un brouillon de soumission en 20 minutes",
      "Aucune demande qui tombe entre deux chaises",
      "Relances envoyées automatiquement",
    ],
  },
];

export function RepresentativeCases() {
  return (
    <div className="cases">
      {cases.map((item, index) => (
        <details key={item.sector} className="case" open={index === 0}>
          <summary className="case__summary">
            <span className="case__index">0{index + 1}</span>
            <span className="case__sector display">{item.sector}</span>
            <span className="case__hook">{item.hook}</span>
            <span className="case__figure display">{item.figure}</span>
            <span className="case__chevron" aria-hidden="true" />
          </summary>

          <div className="case__body">
            <div className="case__col">
              <h4>Le problème</h4>
              <p>{item.irritant}</p>
              <p className="case__meta">{item.meta}</p>
            </div>

            <div className="case__col">
              <h4>Ce que ça coûte</h4>
              <dl className="case__calc">
                {item.calculation.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="case__total display">{item.total}</p>
              <p className="case__total-note">{item.totalNote}</p>
            </div>

            <div className="case__col">
              <h4>La réponse possible</h4>
              <p className="case__answer">{item.response}</p>
              <ul>
                {item.means.map((mean) => (
                  <li key={mean}>{mean}</li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
