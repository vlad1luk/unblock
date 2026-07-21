const phases = [
  {
    number: "01",
    title: "Diagnostic",
    timing: "30 min · gratuit",
    description:
      "Comprendre ce qui bloque, sur place, en regardant le travail se faire. Sans engagement.",
  },
  {
    number: "02",
    title: "Cadrage",
    timing: "Coût réel · options",
    description:
      "Chiffrer le temps perdu, les erreurs et les occasions manquées, puis présenter les options — incluant celle de ne rien construire.",
  },
  {
    number: "03",
    title: "Construction",
    timing: "2 à 6 semaines",
    description:
      "Livrer une solution à portée fixe : logiciel sur mesure, automatisation, agent IA, intégration ou meilleur processus.",
  },
  {
    number: "04",
    title: "Mesure",
    timing: "Avant / après",
    description:
      "Documenter le résultat. Unblock est jugée sur ce qui est livré, pas sur les heures facturées.",
  },
];

export function MethodFlow() {
  return (
    <ol className="method" aria-label="La méthode Unblock, en quatre phases">
      {phases.map((phase, index) => (
        <li
          key={phase.number}
          className={index === 3 ? "method__step method__step--resolved" : "method__step"}
        >
          <span className="method__node" aria-hidden="true" />
          <div className="method__head">
            <span className="method__number">{phase.number}</span>
            <h3 className="method__title display">{phase.title}</h3>
          </div>
          <p className="method__timing">{phase.timing}</p>
          <p className="method__desc">{phase.description}</p>
        </li>
      ))}
    </ol>
  );
}
