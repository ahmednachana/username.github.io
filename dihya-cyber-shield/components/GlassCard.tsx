"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: "green" | "red" | "blue" | "none";
}

export default function GlassCard({
  children,
  className = "",
  glow = "green",
}: GlassCardProps) {
  const glowClass =
    glow === "red"
      ? "glow-border-red"
      : glow === "blue"
        ? "glow-border-blue"
        : glow === "green"
          ? "glow-border-green"
          : "";

  return (
    <div className={`glass-card rounded-xl p-6 ${glowClass} ${className}`}>
      {children}
    </div>
  );
}
