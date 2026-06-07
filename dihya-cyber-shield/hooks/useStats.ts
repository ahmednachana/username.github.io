"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";

export interface DashboardStats {
  total: number;
  safe: number;
  suspicious: number;
  dangerous: number;
  threatsDetected?: number;
  wifiScans?: number;
  sandboxScans?: number;
  qrScans?: number;
  emailScans?: number;
  scamScans?: number;
  domainScans?: number;
  scansOverTime: { date: string; count: number }[];
  threatDistribution: { name: string; value: number; color: string }[];
  safeVsUnsafe: { name: string; count: number }[];
  networkRiskStats?: { name: string; count: number }[];
  moduleStats?: { name: string; count: number }[];
}

export function useStats() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get<{ success: boolean; data?: DashboardStats }>("/api/stats");
      if (data.success && data.data) setStats(data.data);
      else throw new Error("Failed");
    } catch {
      setError("stats_failed");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
}
