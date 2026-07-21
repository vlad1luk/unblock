/*
 * Emplacement du premier cas réel. Composant volontairement séparé des
 * cas types représentatifs : aucun contenu du mandat réel ne doit être
 * publié ici avant que toutes les validations écrites soient reçues.
 */
export function RealCaseDraft() {
  return (
    <div className="draft">
      <p className="draft__status">
        <i aria-hidden="true" />
        En préparation — publication après validation
      </p>
      <h2 id="real-case-title" className="display">
        Le premier cas réel sera documenté ici.
      </h2>
      <p className="draft__copy">
        Un mandat réel est en cours de documentation : le problème, l’intervention
        et la mesure avant / après. Il sera publié une fois toutes les
        confirmations écrites reçues — la crédibilité d’Unblock repose sur des
        faits vérifiables, pas sur des promesses.
      </p>
    </div>
  );
}
