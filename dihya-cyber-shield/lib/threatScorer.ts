export type ThreatStatus = "SAFE" | "SUSPICIOUS" | "DANGEROUS";

export interface ThreatStats {
  malicious: number;
  suspicious: number;
  harmless: number;
  undetected: number;
  total: number;
}

export interface ThreatScoreResult {
  score: number;
  status: ThreatStatus;
  stats: ThreatStats;
}

export function calculateThreatScore(stats: ThreatStats): ThreatScoreResult {
  const { malicious, suspicious, harmless, undetected, total } = stats;

  if (total === 0) {
    return {
      score: 0,
      status: "SAFE",
      stats,
    };
  }

  const maliciousWeight = malicious * 2;
  const suspiciousWeight = suspicious * 1.2;
  const weightedThreats = maliciousWeight + suspiciousWeight;
  const maxWeight = total * 2;

  const rawScore = Math.round((weightedThreats / maxWeight) * 100);
  const score = Math.min(100, Math.max(0, rawScore));

  let status: ThreatStatus = "SAFE";
  if (score >= 70 || malicious >= 5) {
    status = "DANGEROUS";
  } else if (score >= 25 || malicious >= 1 || suspicious >= 3) {
    status = "SUSPICIOUS";
  }

  if (malicious === 0 && suspicious === 0 && harmless > 0) {
    return { score: Math.min(score, 10), status: "SAFE", stats };
  }

  return { score, status, stats };
}

export function extractStatsFromVT(lastAnalysisStats?: Record<string, number>): ThreatStats {
  const stats = lastAnalysisStats ?? {};
  const malicious = stats.malicious ?? 0;
  const suspicious = stats.suspicious ?? 0;
  const harmless = stats.harmless ?? 0;
  const undetected = stats.undetected ?? 0;
  const timeout = stats.timeout ?? 0;
  const failure = stats.failure ?? 0;

  const total = malicious + suspicious + harmless + undetected + timeout + failure;

  return { malicious, suspicious, harmless, undetected, total };
}
