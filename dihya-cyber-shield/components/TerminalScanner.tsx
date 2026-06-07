"use client";

import { useEffect, useState, useRef } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useSound } from "@/hooks/useSound";

export default function TerminalScanner({
  active,
  steps,
  mode = "url",
  onComplete,
}: {
  active: boolean;
  steps?: string[];
  mode?: "url" | "file";
  onComplete?: () => void;
}) {
  const { t } = useTranslation();
  const { scanStart, scanStep } = useSound();
  const terminalSteps = steps ?? (mode === "file" ? t.terminal.fileSteps : t.terminal.steps);
  const [logs, setLogs] = useState<string[]>([]);
  const [i, setI] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!active) {
      setLogs([]);
      setI(0);
      started.current = false;
      return;
    }
    if (!started.current) {
      scanStart();
      started.current = true;
    }
    setLogs([]);
    setI(0);
    const iv = setInterval(() => {
      setI((prev) => {
        if (prev >= terminalSteps.length) {
          clearInterval(iv);
          onComplete?.();
          return prev;
        }
        scanStep(prev);
        setLogs((l) => [...l, `> ${terminalSteps[prev]}`]);
        if (prev === terminalSteps.length - 1) {
          clearInterval(iv);
          onComplete?.();
        }
        return prev + 1;
      });
    }, 480);
    return () => clearInterval(iv);
  }, [active, terminalSteps, onComplete, scanStart, scanStep]);

  if (!active && !logs.length) return null;

  return (
    <div className="terminal-cinematic relative overflow-hidden rounded-xl border border-[#00ff88]/30 bg-black/95 p-4 font-mono text-sm">
      <div className="scanlines pointer-events-none absolute inset-0 opacity-15" aria-hidden />
      <div className="relative mb-3 flex items-center gap-2 border-b border-[#00ff88]/15 pb-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff0044]" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#00ff88]" />
        <span className="ms-2 text-[10px] tracking-widest text-gray-600">{t.terminal.title}</span>
        {active && (
          <span className="ms-auto text-[10px] text-[#00ff88]">{t.terminal.scanning}</span>
        )}
      </div>
      <div className="relative min-h-[100px] max-h-[220px] overflow-y-auto">
        {logs.map((log, n) => (
          <p
            key={`${log}-${n}`}
            className={`mb-1 text-xs sm:text-sm ${
              log.includes("threat") || log.includes("malware") || log.includes("خبيث")
                ? "text-[#ff0044]"
                : log.includes("completed") || log.includes("ready") || log.includes("Done") || log.includes("تم")
                  ? "text-[#00ff88]"
                  : "text-[#00aaff]"
            }`}
          >
            {log}
          </p>
        ))}
        {active && i < terminalSteps.length && <span className="terminal-cursor inline-block" />}
      </div>
    </div>
  );
}
