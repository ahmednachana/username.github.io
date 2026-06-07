"use client";

import dynamic from "next/dynamic";
import GlassCard from "./GlassCard";
import { useTranslation } from "@/hooks/useTranslation";
import CyberLoader from "./CyberLoader";

const Inner = dynamic(() => import("./DashboardChartsInner"), { ssr: false, loading: () => <CyberLoader /> });

export default function DashboardCharts(props: {
  scansOverTime: { date: string; count: number }[];
  threatDistribution: { name: string; value: number; color: string }[];
  safeVsUnsafe: { name: string; count: number }[];
}) {
  const { t } = useTranslation();
  const has = props.scansOverTime.length > 0 || props.threatDistribution.some((d) => d.value > 0);
  if (!has)
    return <GlassCard className="text-center font-mono text-sm text-gray-600">{t.dashboard.noData}</GlassCard>;
  return <Inner {...props} labels={t.dashboard} />;
}
