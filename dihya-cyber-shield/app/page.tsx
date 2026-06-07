"use client";

import StatCard from "@/components/StatCard";
import QuickScan from "@/components/QuickScan";
import DashboardCharts from "@/components/DashboardCharts";
import ToolsCommandCenter from "@/components/tools/ToolsCommandCenter";
import PageTransition from "@/components/PageTransition";
import { ProtectionQuickBanner } from "@/components/protection/ProtectionCenter";
import HomeHero from "@/components/home/HomeHero";
import FeatureStrip from "@/components/home/FeatureStrip";
import SectionHeader from "@/components/home/SectionHeader";
import HomeCTA from "@/components/home/HomeCTA";
import BentoShowcase from "@/components/home/BentoShowcase";
import ScrollReveal from "@/components/home/ScrollReveal";
import { useStats } from "@/hooks/useStats";
import { useTranslation } from "@/hooks/useTranslation";

export default function HomePage() {
  const { t } = useTranslation();
  const { stats, loading } = useStats();

  return (
    <PageTransition>
      <HomeHero />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <ScrollReveal className="relative -mt-6 z-20">
          <FeatureStrip />
        </ScrollReveal>

        <ScrollReveal className="relative mt-16" delay={100}>
          <SectionHeader kicker="CAPABILITIES" title={t.home.hero} subtitle={t.home.subtitle} />
          <BentoShowcase />
        </ScrollReveal>

        <ScrollReveal className="relative mt-16" delay={150}>
          <section id="quick-scan" className="scroll-mt-24">
            <SectionHeader kicker={t.home.quickScan} title={t.home.startScan} align="start" />
            <QuickScan />
          </section>
        </ScrollReveal>

        <ScrollReveal className="mt-12" delay={100}>
          <ProtectionQuickBanner />
        </ScrollReveal>

        <ScrollReveal className="relative mt-16">
          <SectionHeader kicker="LIVE" title={t.home.liveStats} />
          {loading && (
            <p className="mb-4 text-center font-mono text-sm text-accent ay-shake-blue" aria-live="polite">
              AY · 0101010101
            </p>
          )}
          <div className="stats-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label={t.dashboard.totalScans} value={loading ? "…" : (stats?.total ?? 0)} accent="green" animate={!loading} />
            <StatCard label={t.dashboard.safeScans} value={loading ? "…" : (stats?.safe ?? 0)} accent="green" animate={!loading} />
            <StatCard label={t.dashboard.dangerousScans} value={loading ? "…" : (stats?.dangerous ?? 0)} accent="red" animate={!loading} />
            <StatCard label={t.dashboard.suspiciousScans} value={loading ? "…" : (stats?.suspicious ?? 0)} accent="blue" animate={!loading} />
          </div>
        </ScrollReveal>

        {!loading && stats && stats.total > 0 && (
          <ScrollReveal className="mt-16">
            <SectionHeader kicker="ANALYTICS" title={t.home.enterDashboard} align="start" />
            <DashboardCharts
              scansOverTime={stats.scansOverTime}
              threatDistribution={stats.threatDistribution}
              safeVsUnsafe={stats.safeVsUnsafe}
            />
          </ScrollReveal>
        )}

        <ScrollReveal className="relative mt-20 pb-8">
          <ToolsCommandCenter showHeader />
        </ScrollReveal>

        <ScrollReveal className="pb-16 pt-4">
          <HomeCTA />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
