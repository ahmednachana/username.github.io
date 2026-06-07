"use client";

import { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import ToolLayout from "@/components/tools/ToolLayout";
import ThreatBadge from "@/components/tools/SecurityResultPanel";
import { analyzePassword } from "@/lib/security/passwordAnalyzer";
import { encryptText, decryptText, VAULT_STORAGE_KEY, type VaultEntry } from "@/lib/security/crypto";
import { useTranslation } from "@/hooks/useTranslation";

export default function PasswordCenterPage() {
  const { t, locale } = useTranslation();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [passphrase, setPassphrase] = useState("");
  const [vaultLabel, setVaultLabel] = useState("");
  const [vaultPass, setVaultPass] = useState("");
  const [entries, setEntries] = useState<VaultEntry[]>([]);
  const [msg, setMsg] = useState("");
  const result = password ? analyzePassword(password, locale) : null;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(VAULT_STORAGE_KEY);
      if (raw) setEntries(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const saveEntry = async () => {
    if (!passphrase || !vaultLabel || !vaultPass) return;
    const encrypted = await encryptText(vaultPass, passphrase);
    const next: VaultEntry[] = [
      ...entries,
      { id: crypto.randomUUID(), label: vaultLabel, encrypted, createdAt: new Date().toISOString() },
    ];
    localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(next));
    setEntries(next);
    setVaultLabel("");
    setVaultPass("");
    setMsg(t.vault.saved);
  };

  const reveal = async (entry: VaultEntry) => {
    if (!passphrase) return;
    try {
      const plain = await decryptText(entry.encrypted, passphrase);
      setMsg(`${entry.label}: ${plain}`);
    } catch {
      setMsg("Wrong passphrase");
    }
  };

  return (
    <ToolLayout title={t.tools.password} subtitle={t.tools.passwordDesc}>
      <GlassCard>
        <p className="mb-2 text-xs text-warning">{t.tools.passwordLocal}</p>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t.tools.passwordPlaceholder}
            autoComplete="off"
            className="w-full rounded-2xl border border-[var(--accent)]/30 bg-black/40 px-4 py-3 font-mono"
          />
          <button type="button" onClick={() => setShow(!show)} className="absolute end-3 top-3 text-xs text-muted">
            {show ? t.tools.hide : t.tools.show}
          </button>
        </div>
      </GlassCard>

      {result && (
        <GlassCard className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ThreatBadge status={result.status} />
            <div className="text-end">
              <p className="text-xs text-muted">{t.tools.strength}</p>
              <p className="text-xl font-bold capitalize text-safe">{result.strength}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted">{t.tools.entropy}</p>
              <p className="font-mono text-lg">{result.entropy} bits</p>
            </div>
            <div>
              <p className="text-xs text-muted">{t.tools.crackTime}</p>
              <p className="font-mono text-lg text-accent">{result.crackTime}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-1">
            {result.checks.map((c) => (
              <li key={c.label} className={`text-sm ${c.passed ? "text-safe" : "text-muted"}`}>
                {c.passed ? "✓" : "✗"} {c.label}
              </li>
            ))}
          </ul>
        </GlassCard>
      )}

      <GlassCard className="mt-6">
        <h3 className="font-mono text-sm font-bold text-accent">{t.vault.title}</h3>
        <p className="mt-1 text-xs text-muted">{t.vault.desc}</p>
        <input
          type="password"
          value={passphrase}
          onChange={(e) => setPassphrase(e.target.value)}
          placeholder={t.vault.passphrase}
          className="mt-4 w-full rounded-2xl border border-dim bg-black/40 px-4 py-2 font-mono text-sm"
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input value={vaultLabel} onChange={(e) => setVaultLabel(e.target.value)} placeholder={t.vault.label} className="rounded-2xl border border-dim bg-black/40 px-4 py-2 font-mono text-sm" />
          <input type="password" value={vaultPass} onChange={(e) => setVaultPass(e.target.value)} placeholder={t.vault.password} className="rounded-2xl border border-dim bg-black/40 px-4 py-2 font-mono text-sm" />
        </div>
        <button type="button" onClick={saveEntry} className="mt-4 rounded-2xl bg-[var(--accent)] px-6 py-2 font-mono text-sm text-white">
          {t.vault.save}
        </button>
        {msg && <p className="mt-3 text-xs text-safe">{msg}</p>}
        <ul className="mt-4 space-y-2">
          {entries.length === 0 && <li className="text-xs text-muted">{t.vault.empty}</li>}
          {entries.map((e) => (
            <li key={e.id} className="flex items-center justify-between rounded-xl border border-dim px-3 py-2">
              <span className="font-mono text-sm">{e.label}</span>
              <button type="button" onClick={() => reveal(e)} className="text-xs text-accent">{t.vault.unlock}</button>
            </li>
          ))}
        </ul>
      </GlassCard>
    </ToolLayout>
  );
}
