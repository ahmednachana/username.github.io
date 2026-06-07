"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import GlassCard from "./GlassCard";

export default function NetworkRiskChart({ data, title }: { data: { name: string; count: number }[]; title: string }) {
  if (!data.some((d) => d.count > 0)) return null;
  return (
    <GlassCard glow="blue" className="mt-6">
      <h3 className="mb-4 font-mono text-sm text-[#00aaff]">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a2530" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Bar dataKey="count" fill="#00aaff" />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
