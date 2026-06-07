import HudFrame from "./HudFrame";
import AnimatedCounter from "@/components/home/AnimatedCounter";

interface StatCardProps {
  label: string;
  value: string | number;
  accent?: "green" | "red" | "blue";
  animate?: boolean;
}

const accentMap = {
  green: { text: "text-safe", bar: "from-[var(--safe)]", glow: "stat-glow-safe" },
  red: { text: "text-danger", bar: "from-[var(--danger)]", glow: "stat-glow-danger" },
  blue: { text: "text-accent", bar: "from-[var(--accent)]", glow: "stat-glow-accent" },
};

export default function StatCard({ label, value, accent = "green", animate = true }: StatCardProps) {
  const c = accentMap[accent];
  const isNumber = typeof value === "number";

  return (
    <HudFrame className={`stat-panel overflow-hidden rounded-2xl p-5 ${c.glow}`}>
      <div className={`stat-bar mb-4 h-0.5 w-12 bg-gradient-to-r ${c.bar} to-transparent`} />
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{label}</p>
      <p className={`mt-2 text-3xl font-black tabular-nums sm:text-4xl ${c.text}`}>
        {isNumber && animate ? <AnimatedCounter value={value} /> : value}
      </p>
    </HudFrame>
  );
}
