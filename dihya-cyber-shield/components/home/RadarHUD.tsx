"use client";

/** Rotating radar sweep — pure CSS/SVG, no canvas */
export default function RadarHUD({ className = "" }: { className?: string }) {
  return (
    <div className={`radar-hud ${className}`} aria-hidden>
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(43,126,254,0.15)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#radarGlow)" />
        {[25, 50, 75, 98].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="rgba(43,126,254,0.2)" strokeWidth="0.5" />
        ))}
        <line x1="100" y1="2" x2="100" y2="198" stroke="rgba(43,126,254,0.15)" strokeWidth="0.5" />
        <line x1="2" y1="100" x2="198" y2="100" stroke="rgba(43,126,254,0.15)" strokeWidth="0.5" />
        <g className="radar-sweep-origin">
          <path d="M100 100 L100 2 A98 98 0 0 1 170 45 Z" fill="rgba(43,126,254,0.12)" />
          <line x1="100" y1="100" x2="100" y2="2" stroke="rgba(0,229,160,0.6)" strokeWidth="1.5" />
        </g>
        <circle cx="130" cy="70" r="3" className="radar-blip radar-blip-a" fill="var(--safe)" />
        <circle cx="75" cy="120" r="2" className="radar-blip radar-blip-b" fill="var(--accent)" />
        <circle cx="145" cy="130" r="2.5" className="radar-blip radar-blip-c" fill="var(--danger)" />
      </svg>
      <span className="radar-label font-mono text-[8px] tracking-widest text-accent/60">SCAN</span>
    </div>
  );
}
