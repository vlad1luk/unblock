const outputs = [
  { label: "LOGICIEL SUR MESURE", midY: 48 },
  { label: "AUTOMATISATION", midY: 124 },
  { label: "AGENT IA", midY: 200 },
  { label: "INTÉGRATION", midY: 276 },
  { label: "MEILLEUR PROCESSUS", midY: 352 },
];

function outputPath(midY: number) {
  return midY === 200 ? "M580,200 H940" : `M580,200 H760 V${midY} H940`;
}

/**
 * Schéma de flux panoramique façon plan technique :
 * PROBLÈME → UNBLOCK → solutions. Les conduites se tracent au
 * chargement, les nœuds apparaissent en cascade, puis des impulsions
 * circulent en continu (SMIL). Décoratif : le contenu est repris
 * dans le texte de la page.
 */
export function Schematic({ className = "" }: { className?: string }) {
  const mono = "var(--font-plex-mono), monospace";
  const inkFaint = "color-mix(in srgb, var(--ink) 55%, transparent)";

  return (
    <svg
      viewBox="0 0 1120 400"
      className={`h-auto w-full ${className}`}
      aria-hidden
      role="presentation"
    >
      {/* repères de coin */}
      {[
        [12, 12],
        [1108, 12],
        [12, 388],
        [1108, 388],
      ].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x - 6},${y} H${x + 6} M${x},${y - 6} V${y + 6}`}
          stroke={inkFaint}
          strokeWidth="1"
        />
      ))}

      <text x="28" y="20" fontFamily={mono} fontSize="10" letterSpacing="2" fill={inkFaint}>
        FIG. 01 — FLUX D’INGÉNIERIE
      </text>
      <text x="1092" y="20" textAnchor="end" fontFamily={mono} fontSize="10" letterSpacing="2" fill={inkFaint}>
        RÉV. A — 2026
      </text>

      {/* conduites */}
      <g fill="none" stroke="var(--blueprint)" strokeWidth="1.25">
        <path
          className="schema-path"
          pathLength={1}
          d="M164,200 H420"
          style={{ animationDelay: "0.2s" }}
        />
        {outputs.map((o, i) => (
          <path
            key={o.label}
            className="schema-path"
            pathLength={1}
            d={outputPath(o.midY)}
            style={{ animationDelay: `${0.5 + i * 0.12}s` }}
          />
        ))}
      </g>

      <text
        x="292"
        y="188"
        textAnchor="middle"
        fontFamily={mono}
        fontSize="9"
        letterSpacing="2"
        fill="var(--blueprint)"
      >
        DIAGNOSTIC
      </text>

      {/* nœud d'entrée */}
      <g className="schema-node">
        <rect x="24" y="168" width="140" height="64" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1" />
        <text x="94" y="196" textAnchor="middle" fontFamily={mono} fontSize="12" fontWeight="600" letterSpacing="2.5" fill="var(--ink)">
          PROBLÈME
        </text>
        <text x="94" y="216" textAnchor="middle" fontFamily={mono} fontSize="8.5" fill={inkFaint}>
          goulots · coûts · erreurs
        </text>
      </g>

      {/* unité centrale */}
      <g className="schema-node" style={{ animationDelay: "0.3s" }}>
        {/* broches */}
        {[440, 470, 500, 530, 560].map((x) => (
          <path
            key={x}
            d={`M${x},112 V120 M${x},280 V288`}
            stroke={inkFaint}
            strokeWidth="1"
          />
        ))}
        <rect x="420" y="120" width="160" height="160" rx="4" fill="var(--blueprint)" />
        <rect x="430" y="130" width="140" height="140" rx="2" fill="none" stroke="var(--ink)" strokeOpacity="0.35" strokeWidth="1" />
        <text
          x="500"
          y="182"
          textAnchor="middle"
          fontFamily="var(--font-fraunces), serif"
          fontStyle="italic"
          fontSize="26"
          fill="var(--ink)"
        >
          ƒ
        </text>
        <text x="500" y="210" textAnchor="middle" fontFamily={mono} fontSize="13" fontWeight="600" letterSpacing="3.5" fill="var(--ink)">
          UNBLOCK
        </text>
        <text x="500" y="228" textAnchor="middle" fontFamily={mono} fontSize="8" letterSpacing="2" fill="var(--ink)" fillOpacity="0.7">
          INGÉNIERIE NUMÉRIQUE
        </text>
      </g>

      {/* nœuds de sortie */}
      {outputs.map((o, i) => (
        <g
          key={o.label}
          className="schema-node"
          style={{ animationDelay: `${0.6 + i * 0.1}s` }}
        >
          <rect
            x="940"
            y={o.midY - 24}
            width="156"
            height="48"
            rx="2"
            fill="var(--paper)"
            stroke={inkFaint}
            strokeWidth="1"
          />
          <text
            x="1018"
            y={o.midY + 3.5}
            textAnchor="middle"
            fontFamily={mono}
            fontSize="9.5"
            letterSpacing="1.5"
            fill="var(--ink)"
          >
            {o.label}
          </text>
        </g>
      ))}

      {/* impulsions */}
      <g className="schema-pulse">
        <circle r="4" fill="var(--blueprint)">
          <animateMotion
            dur="1.8s"
            begin="1.4s"
            repeatCount="indefinite"
            path="M164,200 H420"
          />
        </circle>
        {outputs.map((o, i) => (
          <circle key={o.label} r="4" fill="var(--blueprint)">
            <animateMotion
              dur="3s"
              begin={`${1.6 + i * 0.55}s`}
              repeatCount="indefinite"
              path={outputPath(o.midY)}
            />
          </circle>
        ))}
      </g>
    </svg>
  );
}
