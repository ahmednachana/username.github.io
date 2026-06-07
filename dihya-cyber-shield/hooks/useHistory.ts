"use client";

import { useState, useEffect, useCallback } from "react";
import axios from "axios";

export interface ScanRecord {
  id: string;
  type: string;
  inputValue: string;
  resultStatus: string;
  score: number;
  maliciousCount: number;
  harmlessCount: number;
  aiExplanation: string | null;
  createdAt: string;
}

export function useHistory(status: string, type: string) {
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (status !== "ALL") params.set("status", status);
      if (type !== "ALL") params.set("type", type);
      const { data } = await axios.get<{ success: boolean; data?: { scans: ScanRecord[] } }>(
        `/api/history?${params}`
      );
      if (!data.success || !data.data) throw new Error("fail");
      setScans(data.data.scans);
    } catch {
      setError("history_failed");
    } finally {
      setLoading(false);
    }
  }, [status, type]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return { scans, loading, error, refetch: fetchHistory };
}
