"use client";

import { useState } from "react";
import axios from "axios";
import GlassCard from "@/components/GlassCard";
import { useTranslation } from "@/hooks/useTranslation";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function AssistantChat() {
  const { t, locale } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", text: t.assistant.welcome },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const { data } = await axios.post<{ success: boolean; data?: { reply: string } }>(
        "/api/assistant",
        { message: userMsg, locale }
      );
      const reply = data.success && data.data ? data.data.reply : t.errors.scanFailed;
      setMessages((m) => [...m, { role: "assistant", text: reply }]);
    } catch {
      setMessages((m) => [...m, { role: "assistant", text: t.errors.scanFailed }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="flex h-[520px] flex-col">
      <div className="mb-2 border-b border-[#00ff88]/20 pb-2 font-mono text-xs text-[#00ff88]">
        {t.assistant.title}
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto pr-2">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-lg p-3 text-sm ${
              m.role === "user"
                ? "ms-auto max-w-[85%] bg-[#00aaff]/15 text-[#00aaff]"
                : "me-auto max-w-[85%] bg-[#00ff88]/10 text-gray-300"
            }`}
          >
            {m.text}
          </div>
        ))}
        {loading && <p className="font-mono text-xs text-gray-500">{t.assistant.thinking}</p>}
      </div>
      <form onSubmit={send} className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.assistant.placeholder}
          className="min-w-0 flex-1 rounded border border-[#00ff88]/30 bg-black/60 px-3 py-2 text-sm text-white"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-[#00ff88] px-4 py-2 font-mono text-sm font-bold text-black disabled:opacity-40"
        >
          {t.assistant.send}
        </button>
      </form>
    </GlassCard>
  );
}
