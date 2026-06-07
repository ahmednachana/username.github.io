import { z } from "zod";
import { locales } from "@/lib/i18n/config";

const localeSchema = z.enum(locales).optional().default("en");

export const urlScanSchema = z.object({
  url: z
    .string()
    .min(1)
    .max(2048)
    .refine((val) => {
      try {
        new URL(val.startsWith("http") ? val : `https://${val}`);
        return true;
      } catch {
        return false;
      }
    }),
  userId: z.string().max(128).optional(),
  locale: localeSchema,
});

export const fileScanSchema = z.object({
  hash: z.string().min(32).max(128).regex(/^[a-fA-F0-9]+$/),
  userId: z.string().max(128).optional(),
  locale: localeSchema,
});

export const wifiScanSchema = z.object({
  ssid: z.string().min(1).max(128),
  securityType: z.enum(["OPEN", "WEP", "WPA", "WPA2", "WPA2-PSK", "WPA3", "WPA3-SAE", "UNKNOWN"]),
  gateway: z.string().max(45).optional().or(z.literal("")),
  userId: z.string().max(128).optional(),
  locale: localeSchema,
});

export const sandboxFetchSchema = z.object({
  url: z.string().min(1).max(2048),
  locale: localeSchema,
  safeMode: z.boolean().optional(),
});

export const safeDownloadSchema = urlScanSchema;

export const socialScanSchema = z.object({
  profileUrl: z.string().min(3).max(2048),
  locale: localeSchema,
});

export const emailAnalyzeSchema = z.object({
  headers: z.string().min(10).max(50000),
  locale: localeSchema,
});

export const scamAnalyzeSchema = z.object({
  text: z.string().min(5).max(10000),
  locale: localeSchema,
});

export const domainIntelSchema = z.object({
  domain: z
    .string()
    .min(3)
    .max(253)
    .regex(/^[a-zA-Z0-9][a-zA-Z0-9.-]*[a-zA-Z0-9]\.?$/),
  locale: localeSchema,
});

export const assistantSchema = z.object({
  message: z.string().min(1).max(2000),
  locale: localeSchema,
});

export const historyFilterSchema = z.object({
  status: z.enum(["SAFE", "SUSPICIOUS", "DANGEROUS", "ALL"]).optional(),
  type: z
    .enum(["url", "file", "wifi", "sandbox", "qr", "email", "scam", "domain", "browser", "ALL"])
    .optional(),
  limit: z.coerce.number().min(1).max(100).optional().default(50),
});
