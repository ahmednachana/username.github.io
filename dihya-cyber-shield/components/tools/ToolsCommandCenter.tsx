"use client";

import Link from "next/link";
import { useTranslation } from "@/hooks/useTranslation";
import { useSound } from "@/hooks/useSound";
import ToolMockupImage from "@/components/tools/ToolMockupImage";
import HudFrame from "@/components/HudFrame";
import {
  CATEGORY_ORDER,
  getFeaturedTool,
  getToolsByCategory,
  type ToolCategory,
} from "@/lib/tools/catalog";

const glowMap = {
  green: "tool-card-green",
  blue: "tool-card-blue",
  red: "tool-card-red",
};

function getToolLabel(t: ReturnType<typeof useTranslation>["t"], id: string): { title: string; desc: string } {
  const map: Record<string, { title: string; desc: string }> = {
    url: { title: t.tools.url, desc: t.tools.urlDesc },
    file: { title: t.tools.file, desc: t.tools.fileDesc },
    qr: { title: t.tools.qr, desc: t.tools.qrDesc },
    password: { title: t.tools.password, desc: t.tools.passwordDesc },
    email: { title: t.tools.email, desc: t.tools.emailDesc },
    scam: { title: t.tools.scam, desc: t.tools.scamDesc },
    download: { title: t.tools.download, desc: t.tools.downloadDesc },
    social: { title: t.tools.social, desc: t.tools.socialDesc },
    domain: { title: t.tools.domain, desc: t.tools.domainDesc },
    cybermap: { title: t.cyberMap.title, desc: t.cyberMap.subtitle },
    browser: { title: t.tools.browser, desc: t.tools.browserDesc },
    wifi: { title: t.tools.wifi, desc: t.tools.wifiDesc },
    sandbox: { title: t.ayBrowser.title, desc: t.ayBrowser.subtitle },
    assistant: { title: t.home.featureAssistantTitle, desc: t.home.featureAssistantDesc },
    academy: { title: t.home.featureAcademyTitle, desc: t.home.featureAcademyDesc },
    dashboard: { title: t.home.featureDashTitle, desc: t.home.featureDashDesc },
  };
  return map[id] ?? { title: id, desc: "" };
}

function categoryLabel(t: ReturnType<typeof useTranslation>["t"], cat: ToolCategory) {
  return t.tools.categories[cat];
}

interface ToolsCommandCenterProps {
  compact?: boolean;
  showHeader?: boolean;
}

export default function ToolsCommandCenter({ compact = false, showHeader = true }: ToolsCommandCenterProps) {
  const { t } = useTranslation();
  const sound = useSound();
  const featured = getFeaturedTool();

  return (
    <div className={compact ? "" : "relative"}>
      {showHeader && (
        <div className="mb-10 text-center">
          <p className="font-mono text-[10px] tracking-[0.35em] text-accent">{t.tools.commandCenter}</p>
          <h2 className="mt-2 text-2xl font-bold text-safe sm:text-3xl">{t.tools.title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted">{t.tools.subtitle}</p>
        </div>
      )}

      {featured && !compact && (
        <Link
          href={featured.href}
          onMouseEnter={() => sound.hover()}
          onClick={() => sound.select()}
          className="group mb-10 block"
        >
          <HudFrame className="featured-tool overflow-hidden rounded-2xl">
            <div className="bg-[var(--surface)]/90 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-block rounded border border-safe/40 bg-safe/10 px-2 py-0.5 font-mono text-[10px] text-safe">
                    {t.tools.primaryTool}
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-safe sm:text-3xl">
                    {featured.icon} {getToolLabel(t, featured.id).title}
                  </h3>
                  <p className="mt-2 max-w-lg text-muted">{getToolLabel(t, featured.id).desc}</p>
                </div>
                <span className="font-mono text-xs text-safe group-hover:underline">
                  {t.tools.launch} →
                </span>
              </div>
            </div>
          </HudFrame>
        </Link>
      )}

      <div className="space-y-10">
        {CATEGORY_ORDER.map((cat) => {
          const items = getToolsByCategory(cat).filter((item) => !item.featured || compact);
          if (items.length === 0) return null;
          return (
            <section key={cat}>
              <div className="mb-4 flex items-center gap-3">
                <span className="category-divider" />
                <h3 className="font-mono text-xs tracking-[0.2em] text-accent">
                  {categoryLabel(t, cat)}
                </h3>
                <span className="category-divider" />
              </div>
              <div className={`grid gap-3 ${compact ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}`}>
                {items.map((tool) => {
                  const label = getToolLabel(t, tool.id);
                  return (
                    <Link
                      key={tool.id}
                      href={tool.href}
                      onMouseEnter={() => sound.hover()}
                      onClick={() => sound.select()}
                      className={`group block h-full overflow-hidden rounded-2xl border border-white/5 bg-[var(--surface)]/80 backdrop-blur-sm transition-all duration-300 hover:border-white/10 ${glowMap[tool.accent]}`}
                    >
                      <ToolMockupImage toolId={tool.id} />
                      <div className="p-4">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-lg"
                          style={{ color: tool.color }}
                        >
                          {tool.icon}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-muted group-hover:text-safe">
                          {t.tools.open}
                        </span>
                      </div>
                      <h4 className="mt-3 font-mono text-sm font-bold" style={{ color: tool.color }}>
                        {label.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">{label.desc}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
