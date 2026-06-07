"use client";

/** Ambient cinematic layers — grid, orbs, scanlines, binary rain, stars */
export default function CinematicBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="cinematic-orb cinematic-orb-a" />
      <div className="cinematic-orb cinematic-orb-b" />
      <div className="cinematic-orb cinematic-orb-c" />
      <div className="star-field absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(43,126,254,0.18),transparent_70%)]" />
      <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(43,126,254,1)_1px,transparent_1px),linear-gradient(90deg,rgba(43,126,254,1)_1px,transparent_1px)] [background-size:64px_64px]" />
      <div className="hero-scanlines absolute inset-0 opacity-[0.04]" />
      <div className="binary-rain absolute inset-0 opacity-[0.06]" />
      <div className="vignette-overlay absolute inset-0" />
      <span className="hero-watermark ay-shake-blue absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-black text-[clamp(8rem,28vw,22rem)] leading-none opacity-[0.03]">
        AY
      </span>
    </div>
  );
}
