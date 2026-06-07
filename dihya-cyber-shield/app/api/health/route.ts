import { NextResponse } from "next/server";
import { prisma } from "@/database/client";

const START = Date.now();

async function pingDb() {
  const t0 = Date.now();
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { ok: true, ms: Date.now() - t0 };
  } catch (e) {
    return { ok: false, ms: Date.now() - t0, error: e instanceof Error ? e.message : "fail" };
  }
}

export async function GET() {
  const db = await pingDb();
  const vtKey = Boolean(process.env.VIRUSTOTAL_API_KEY);
  const apiKey = Boolean(process.env.A7_API_KEY);

  const services = [
    { name: "database", status: db.ok ? "up" : "down", latencyMs: db.ms },
    { name: "virusTotal", status: vtKey ? "configured" : "mock", latencyMs: 0 },
    { name: "zeroTrust", status: apiKey ? "enforced" : "open", latencyMs: 0 },
    { name: "platform", status: "up", latencyMs: Date.now() - START },
  ];

  const healthy = db.ok;
  return NextResponse.json(
    {
      status: healthy ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      version: "1.0.0",
      platform: "A7 Cyber Security",
      services,
    },
    { status: healthy ? 200 : 503 }
  );
}
