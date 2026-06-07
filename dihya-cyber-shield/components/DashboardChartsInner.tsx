"use client";

import {
  LineChart, Line, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import GlassCard from "./GlassCard";

export default function DashboardChartsInner({
  scansOverTime,
  threatDistribution,
  safeVsUnsafe,
  labels,
}: {
  scansOverTime: { date: string; count: number }[];
  threatDistribution: { name: string; value: number; color: string }[];
  safeVsUnsafe: { name: string; count: number }[];
  labels: { scansOverTime: string; threatDistribution: string; safeVsUnsafe: string };
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <GlassCard glow="green" className="lg:col-span-2">
        <h3 className="mb-4 font-mono text-sm text-[#00ff88]">{labels.scansOverTime}</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={scansOverTime}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2530" />
            <XAxis dataKey="date" stroke="#6b7280" tick={{ fontSize: 10 }} />
            <YAxis stroke="#6b7280" />
            <Tooltip contentStyle={{ background: "#020408", border: "1px solid #00ff88" }} />
            <Line type="monotone" dataKey="count" stroke="#00ff88" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>
      <GlassCard glow="blue">
        <h3 className="mb-4 font-mono text-sm text-[#00aaff]">{labels.threatDistribution}</h3>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie data={threatDistribution.filter((d) => d.value > 0)} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {threatDistribution.map((e, i) => (
                <Cell key={i} fill={e.color} />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </GlassCard>
      <GlassCard glow="red">
        <h3 className="mb-4 font-mono text-sm text-[#ff0044]">{labels.safeVsUnsafe}</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={safeVsUnsafe}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1a2530" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Bar dataKey="count" fill="#00ff88" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>
    </div>
  );
}
