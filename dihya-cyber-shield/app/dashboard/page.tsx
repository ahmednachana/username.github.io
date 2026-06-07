"use client";

import StatCard from "@/components/StatCard";
import DashboardCharts from "@/components/DashboardCharts";
import NetworkRiskChart from "@/components/NetworkRiskChart";
import ModuleStatsChart from "@/components/ModuleStatsChart";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { ProtectionQuickBanner } from "@/components/protection/ProtectionCenter";
import { useStats } from "@/hooks/useStats";
import { useTranslation } from "@/hooks/useTranslation";

export default function DashboardPage() {
  const { t } = useTranslation();
  const { stats, loading, error, refetch } = useStats();
  const errMsg = error ? t.errors.statsFailed : null;

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#00ff88]">{t.dashboard.title}</h1>
            <p className="mt-1 text-gray-400">{t.dashboard.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-lg border border-[#00ff88]/40 px-4 py-2 font-mono text-sm text-[#00ff88] hover:bg-[#00ff88]/10"
          >
            {t.dashboard.refresh}
          </button>
        </div>

        {errMsg && <div className="mb-6 rounded-lg border border-[#ff0044]/50 p-4 text-[#ff0044]">{errMsg}</div>}

        <div className="mb-8">
          <ProtectionQuickBanner />
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard label={t.dashboard.totalScans} value={loading ? "…" : (stats?.total ?? 0)} accent="green" />
          <StatCard label={t.dashboard.threatsDetected} value={loading ? "…" : (stats?.threatsDetected ?? 0)} accent="red" />
          <StatCard label={t.dashboard.safeScans} value={loading ? "…" : (stats?.safe ?? 0)} accent="green" />
          <StatCard label={t.dashboard.suspiciousScans} value={loading ? "…" : (stats?.suspicious ?? 0)} accent="blue" />
          <StatCard label={t.dashboard.dangerousScans} value={loading ? "…" : (stats?.dangerous ?? 0)} accent="red" />
        </div>

        {!loading && stats && (
          <>
            <DashboardCharts
              scansOverTime={stats.scansOverTime}
              threatDistribution={stats.threatDistribution}
              safeVsUnsafe={stats.safeVsUnsafe}
            />
            {stats.moduleStats && (
              <ModuleStatsChart data={stats.moduleStats} title={t.dashboard.moduleStats} />
            )}
            {stats.networkRiskStats && (
              <NetworkRiskChart data={stats.networkRiskStats} title={t.dashboard.networkRisk} />
            )}
            {stats.total > 0 && (
              <GlassCard className="mt-6">
                <h3 className="mb-4 font-mono text-sm text-gray-500">{t.dashboard.safeRatio}</h3>
                <div className="flex items-center gap-4">
                  <div className="h-4 flex-1 overflow-hidden rounded-full bg-gray-800">
                    <div
                      className="h-full bg-[#00ff88] transition-all"
                      style={{ width: `${(stats.safe / stats.total) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-sm text-[#00ff88]">
                    {Math.round((stats.safe / stats.total) * 100)}% {t.dashboard.percentSafe}
                  </span>
                </div>
              </GlassCard>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
