"use client";

import { useState, useCallback } from "react";
import axios from "axios";
import type { ScanResult } from "@/components/ScanResultCard";
import type { Locale } from "@/lib/i18n/config";

type ApiRes = { success: boolean; data?: ScanResult; error?: string };

export function useUrlScan() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  const scan = useCallback(async (url: string, locale: Locale = "en") => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.post<ApiRes>("/api/scan-url", { url, locale });
      if (!data.success || !data.data) throw new Error(data.error ?? "fail");
      setResult(data.data);
      return data.data;
    } catch (err) {
      const msg = axios.isAxiosError(err) ? String(err.response?.data?.error ?? err.message) : "fail";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { scan, loading, error, result, setResult };
}

export function useFileScan() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  const scan = useCallback(async (hash: string, locale: Locale = "en") => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data } = await axios.post<ApiRes>("/api/scan-file", { hash, locale });
      if (!data.success || !data.data) throw new Error(data.error ?? "fail");
      setResult(data.data);
      return data.data;
    } catch (err) {
      const msg = axios.isAxiosError(err) ? String(err.response?.data?.error ?? err.message) : "fail";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { scan, loading, error, result, setResult };
}
