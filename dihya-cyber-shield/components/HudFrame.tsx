"use client";

export default function HudFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`hud-frame relative ${className}`}>
      <span className="hud-corner hud-tl" aria-hidden />
      <span className="hud-corner hud-tr" aria-hidden />
      <span className="hud-corner hud-bl" aria-hidden />
      <span className="hud-corner hud-br" aria-hidden />
      {children}
    </div>
  );
}
