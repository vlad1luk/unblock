/*
 * Élément signature : un signal qui circule, rencontre un blocage,
 * puis reprend. Pur SVG + CSS — l'état final (résolu) est affiché
 * directement sous prefers-reduced-motion.
 */
export function SignatureFlow() {
  return (
    <figure
      className="sig"
      aria-label="Schéma : un flux d’abord bloqué, puis rétabli — du problème au résultat"
    >
      <svg
        className="sig__svg"
        viewBox="0 0 1200 175"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path className="sig__ruler" d="M40 140 H1160" />
        <path className="sig__before" pathLength={1} d="M40 88 H560" />
        <path className="sig__after" pathLength={1} d="M640 88 H1160" />
        <rect className="sig__valve" x={586} y={74} width={28} height={28} rx={5} />
        <circle className="sig__pulse sig__pulse--a" cx={40} cy={88} r={5} />
        <circle className="sig__pulse sig__pulse--b" cx={40} cy={88} r={5} />
        <circle className="sig__pulse sig__pulse--c" cx={40} cy={88} r={5} />
      </svg>

      <figcaption className="sig__labels">
        <span>Problème</span>
        <span className="sig__labels-blocked">Blocage</span>
        <span className="sig__labels-restored">Flux rétabli</span>
      </figcaption>
    </figure>
  );
}
