"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import GlassCard from "./GlassCard";

interface ModuleStatsChartProps {
  data: { name: string; count: number }[];
  title: string;
}

export default function ModuleStatsChart({ data, title }: ModuleStatsChartProps) {
  const hasData = data.some((d) => d.count > 0);
  if (!hasData) return null;

  return (
    <GlassCard className="mt-6">
      <h3 className="mb-4 font-mono text-sm text-gray-500">{title}</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2030" />
          <XAxis dataKey="name" tick={{ fill: "#6b7280", fontSize: 11 }} />
          <YAxis tick={{ fill: "#6b7280", fontSize: 11 }} />
          <Tooltip
            contentStyle={{ background: "#0a0f14", border: "1px solid #00ff8830", borderRadius: 8 }}
            labelStyle={{ color: "#00ff88" }}
          />
          <Bar dataKey="count" fill="#00aaff" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
