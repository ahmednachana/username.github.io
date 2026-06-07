import { NextResponse } from "next/server";

const spec = {
  openapi: "3.0.3",
  info: {
    title: "A7 Cyber Security API",
    version: "1.0.0",
    description: "Threat scanning and security analysis endpoints. Zero Trust: send Authorization: Bearer <A7_API_KEY> or x-a7-api-key header.",
  },
  servers: [{ url: "/", description: "Current host" }],
  paths: {
    "/api/scan-url": {
      post: {
        summary: "Scan URL via VirusTotal",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["url"],
                properties: { url: { type: "string" }, locale: { type: "string", enum: ["en", "ar", "rif"] } },
              },
            },
          },
        },
        responses: { "200": { description: "Scan result" } },
      },
    },
    "/api/scan-file": {
      post: {
        summary: "Scan file hash (SHA256)",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["hash"],
                properties: { hash: { type: "string" }, locale: { type: "string" } },
              },
            },
          },
        },
      },
    },
    "/api/analyze-email": { post: { summary: "Analyze email headers (SPF/DKIM/DMARC)" } },
    "/api/analyze-scam": { post: { summary: "Scam/phishing text analysis" } },
    "/api/domain-intel": { post: { summary: "Domain intelligence lookup" } },
    "/api/scan-wifi": { post: { summary: "WiFi security assessment" } },
    "/api/sandbox-fetch": { post: { summary: "Sandbox URL fetch (isolated)" } },
    "/api/assistant": { post: { summary: "Security assistant Q&A" } },
    "/api/stats": { get: { summary: "Dashboard statistics" } },
    "/api/history": { get: { summary: "Scan history" } },
    "/api/audit": { get: { summary: "Audit log entries" } },
    "/api/export": { get: { summary: "Export scans as JSON" } },
    "/api/health": { get: { summary: "Health check — no auth required" } },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer" },
      apiKey: { type: "apiKey", in: "header", name: "x-a7-api-key" },
    },
  },
  security: [{ bearerAuth: [] }, { apiKey: [] }],
};

export async function GET() {
  return NextResponse.json(spec);
}
