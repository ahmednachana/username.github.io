# AY Cyber Shield

**AY Cyber Shield** — integrated cyber security platform with isolated **AY Browser** for safe preview of suspicious links.

## Features

| Module | Route | Description |
|--------|-------|-------------|
| Dashboard | `/` | Live stats, quick URL scan, charts, security arsenal |
| **AY Browser** | `/browser` | Isolated sandbox browser with warning screen & security report |
| URL Scanner | `/scan` | VirusTotal + AI analysis |
| QR Analyzer | `/tools/qr` | Decode & scan QR URLs |
| File Scanner | `/scan?tab=file` | SHA256 reputation |
| Email Analyzer | `/tools/email` | SPF / DKIM / DMARC |
| Browser Test | `/tools/browser` | HTTPS & cookies |
| Password Vault | `/tools/password` | AES-256 local encryption |
| WiFi Guide | `/scan/wifi` | Network security tips |
| Scam Detector | `/tools/scam` | Phishing analysis |
| Audit Log | `/audit` | Immutable operation log |

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
VIRUSTOTAL_API_KEY=          # Real URL/file scanning
GOOGLE_SAFEBROWSING_API_KEY= # Optional blacklist check in AY Browser
AY_API_KEY=                  # Zero Trust API (optional)
```

## AY Browser — Security Architecture

1. **Pre-flight check** (`POST /api/browser-check`) — domain age, blacklist (OpenPhish + optional Google Safe Browsing), trust score
2. **Mandatory warning screen** — user must confirm before loading
3. **Server-side fetch** — HTML retrieved in isolated server context, scripts stripped in Safe Mode
4. **iframe sandbox** — `sandbox="allow-same-origin allow-forms"` (Safe Mode) or limited scripts in normal mode
5. **postMessage** — link clicks reported to parent with strict `origin` validation
6. **Session report** — blocked scripts, network log, clicked links, JSON/PDF export

### Open from any tool

Buttons **"Open in AY Browser"** appear on URL scan results, QR results, and scam detector when a URL is found.

```
/browser?url=https://example.com
```

### Test isolation

1. Open `/browser`
2. Enter a URL → review warning screen
3. Enable **Safe Mode** → verify scripts are stripped
4. End session → review security report

## API Examples

```bash
# Scan URL
curl -X POST http://localhost:3000/api/scan-url \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","locale":"en"}'

# Browser pre-check
curl -X POST http://localhost:3000/api/browser-check \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","locale":"ar"}'

# Health
curl http://localhost:3000/api/health
```

## CLI

```bash
npm run cli -- scan-url https://example.com
npm run cli -- health
```

## Docker

```bash
docker compose up --build
```

## Design System

| Token | Color |
|-------|-------|
| Background | `#0A0C10` |
| Surface | `#15171C` |
| Safe | `#00E5A0` |
| Danger | `#FF3A4D` |
| Warning | `#FFB74D` |
| Accent | `#2B7EFE` |
| Gradient | `#6C3BFF` → `#00C2FF` |

Fonts: **Inter/Geist** (EN), **Cairo** (AR RTL). Dark/light theme in Settings.

## Security

- CSP, HSTS, X-Frame-Options via middleware
- Zod validation on all API inputs
- Rate limiting (30 req/min)
- AES-256-GCM password vault (client-side)
- Audit log for all scan operations

## Stack

Next.js 16 · React 19 · Prisma/SQLite · Tailwind 4 · Recharts · VirusTotal API
