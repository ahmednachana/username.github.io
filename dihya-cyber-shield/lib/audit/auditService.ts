import { prisma } from "@/database/client";

export type AuditAction =
  | "scan.url"
  | "scan.file"
  | "scan.wifi"
  | "scan.qr"
  | "analyze.email"
  | "analyze.scam"
  | "analyze.domain"
  | "sandbox.fetch"
  | "assistant.query"
  | "export.report"
  | "auth.denied";

export async function logAudit(params: {
  action: AuditAction | string;
  resource: string;
  detail?: string;
  status?: "success" | "failure" | "blocked";
  ip?: string;
  userAgent?: string;
}) {
  try {
    await prisma.auditLog.create({
      data: {
        action: params.action,
        resource: params.resource.slice(0, 500),
        detail: params.detail?.slice(0, 2000) ?? null,
        status: params.status ?? "success",
        ip: params.ip ?? null,
        userAgent: params.userAgent?.slice(0, 300) ?? null,
      },
    });
  } catch {
    /* audit must not break main flow */
  }
}

export async function getAuditLogs(limit = 100) {
  return prisma.auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
