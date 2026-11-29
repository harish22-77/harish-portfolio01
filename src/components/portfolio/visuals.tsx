import type { Project } from "@/content/portfolio";

const S = { stroke: "currentColor", fill: "none", strokeWidth: 1.5 } as const;

export function HeroCircuit() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full text-foreground" role="img" aria-label="Abstract circuit board illustration with a rover silhouette">
      <g {...S} opacity="0.35">
        {[60, 120, 180, 240, 300].map((y, i) => (
          <path key={y} className="trace" style={{ animationDelay: `${i * 0.2}s` }} d={`M0 ${y} H${80 + i * 20} l30 30 H${260 - i * 10} l20 -20 H400`} />
        ))}
      </g>
      <rect x="140" y="120" width="120" height="120" rx="8" className="fill-card" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} stroke="currentColor" strokeWidth="2">
          <line x1={152 + i * 19} y1="108" x2={152 + i * 19} y2="120" />
          <line x1={152 + i * 19} y1="240" x2={152 + i * 19} y2="252" />
          <line x1="128" y1={132 + i * 19} x2="140" y2={132 + i * 19} />
          <line x1="260" y1={132 + i * 19} x2="272" y2={132 + i * 19} />
        </g>
      ))}
      <text x="200" y="176" textAnchor="middle" className="fill-foreground font-mono" fontSize="13">ESP32</text>
      <text x="200" y="196" textAnchor="middle" className="fill-muted-foreground font-mono" fontSize="9">HS-01 · ECE</text>
      <circle cx="200" cy="216" r="5" className="fill-accent pulse-dot" />
      {/* rover */}
      <g transform="translate(110 300)" stroke="currentColor" strokeWidth="2" className="fill-card">
        <rect x="20" y="0" width="140" height="34" rx="6" />
        <line x1="60" y1="0" x2="60" y2="-24" /><circle cx="60" cy="-28" r="5" className="fill-accent" />
        {[30, 70, 110, 150].map((x) => <circle key={x} cx={x} cy="46" r="14" />)}
      </g>
      {[[40, 60], [360, 120], [60, 300], [340, 300]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" className="fill-accent" />)}
    </svg>
  );
}

export function ProjectVisual({ kind }: { kind: Project["visual"] }) {
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full text-foreground" aria-hidden="true">
      {kind === "hud" && (<g {...S} strokeWidth={2}>
        <path d="M20 178 H300" strokeDasharray="4 6" opacity=".4" />
        {/* phone sending navigation data */}
        <rect x="18" y="66" width="46" height="80" rx="8" className="fill-card" />
        <path d="M32 82 h18 M32 92 h12" opacity=".45" />
        <path d="M41 104 v14 l12 10" className="stroke-accent-ink" />
        {/* bluetooth link */}
        <path d="M66 104 c22 -26 40 -26 52 -4" strokeDasharray="4 5" opacity=".55" />
        <path d="M96 92 l10 8 l-10 8" opacity=".55" />
        {/* HUD module */}
        <rect x="118" y="44" width="150" height="96" rx="10" className="fill-card" />
        <text x="132" y="64" fontSize="9" className="fill-muted-foreground font-mono" stroke="none">NEXT TURN</text>
        <path d="M140 118 V86 H196" className="stroke-accent-ink" strokeWidth={2.5} />
        <path d="M188 78 l10 8 l-10 8" className="stroke-accent-ink" strokeWidth={2.5} />
        <path d="M140 128 h56 M140 136 h34" opacity=".35" />
        {/* four physical buttons */}
        {[136, 158, 180, 202].map((x) => <circle key={x} cx={x} cy="152" r="6" className="fill-card" />)}
        {/* handlebar mount */}
        <path d="M238 140 v22 M224 162 h28" />
      </g>)}
      {kind === "rover" && (<g {...S} strokeWidth={2}>
        <path d="M20 170 H300" strokeDasharray="4 6" opacity=".4" />
        <rect x="90" y="90" width="140" height="44" rx="8" className="fill-card" />
        <line x1="140" y1="90" x2="140" y2="60" /><circle cx="140" cy="56" r="6" className="fill-accent" />
        {[110, 150, 190, 210].map((x, i) => <circle key={i} cx={i === 3 ? 230 : x} cy="146" r="16" className="fill-card" />)}
        <path d="M40 40 h40 v30 h-40z M250 30 h40 v40 h-40z" strokeDasharray="3 4" opacity=".5" />
      </g>)}
      {kind === "map" && (<g {...S}>
        {Array.from({ length: 6 }).map((_, r) => Array.from({ length: 10 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={20 + c * 28} y={16 + r * 28} width="24" height="24" rx="3"
            className={(r * 3 + c * 7) % 5 === 0 ? "fill-accent" : (r + c) % 3 === 0 ? "fill-muted" : "fill-card"} opacity=".9" />
        )))}
        <path d="M30 150 L110 60 L200 110 L290 40" strokeWidth={2.5} />
      </g>)}
      {kind === "vision" && (<g {...S} strokeWidth={2}>
        {[0, 1, 2].map((i) => <rect key={i} x={30 + i * 90} y="60" width="70" height="100" rx="4" className="fill-muted" stroke="none" />)}
        <rect x="24" y="52" width="82" height="116" className="stroke-accent-ink" strokeWidth={2.5} />
        <rect x="204" y="52" width="82" height="116" className="stroke-accent-ink" strokeWidth={2.5} />
        <rect x="24" y="36" width="70" height="16" className="fill-accent" stroke="none" />
        <text x="30" y="48" fontSize="10" className="fill-foreground font-mono" stroke="none">item 0.92</text>
      </g>)}
      {kind === "greenhouse" && (<g {...S} strokeWidth={2}>
        <path d="M60 170 V90 L160 30 L260 90 V170 Z" className="fill-card" />
        <path d="M160 30 V170 M60 120 H260" opacity=".4" />
        {[100, 140, 180, 220].map((x) => <path key={x} d={`M${x} 170 v-22 m0 8 q-10 -4 -12 -14 m12 8 q10 -4 12 -14`} className="stroke-accent-ink" />)}
        <circle cx="280" cy="40" r="14" className="fill-accent" stroke="none" />
      </g>)}
      {kind === "solar" && (<g {...S} strokeWidth={2}>
        <circle cx="260" cy="50" r="22" className="fill-accent" stroke="none" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="260" y1="50" x2={260 + 36 * Math.cos((a * Math.PI) / 180)} y2={50 + 36 * Math.sin((a * Math.PI) / 180)} opacity=".5" />)}
        <g transform="rotate(-25 130 110)"><rect x="70" y="90" width="120" height="50" className="fill-card" />
          <path d="M100 90 v50 M130 90 v50 M160 90 v50 M70 115 h120" opacity=".5" /></g>
        <path d="M130 135 V175 M100 175 H160" />
      </g>)}
    </svg>
  );
}
