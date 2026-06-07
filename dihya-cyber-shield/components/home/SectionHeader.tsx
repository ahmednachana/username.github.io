"use client";

interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}

export default function SectionHeader({ kicker, title, subtitle, align = "center" }: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-start items-start";

  return (
    <div className={`section-header mb-8 flex flex-col gap-2 ${alignClass}`}>
      <div className="flex w-full items-center gap-4">
        {align === "center" && <span className="section-line flex-1" />}
        <p className="shrink-0 font-mono text-[10px] tracking-[0.45em] text-accent">{kicker}</p>
        {align === "center" && <span className="section-line flex-1" />}
      </div>
      <h2 className="text-2xl font-black text-[var(--foreground)] sm:text-3xl">{title}</h2>
      {subtitle && <p className="max-w-2xl text-sm leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
