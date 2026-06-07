"use client";

export default function BinaryMarquee({ className = "" }: { className?: string }) {
  const stream = "0101010101 · AY · 0101010101 · CYBER SHIELD · ";
  const repeated = stream.repeat(8);

  return (
    <div className={`binary-marquee overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <div className="binary-marquee-track inline-flex">
        <span className="font-mono text-[10px] tracking-[0.35em] text-accent/50">{repeated}</span>
        <span className="font-mono text-[10px] tracking-[0.35em] text-accent/50">{repeated}</span>
      </div>
    </div>
  );
}
