"use client";

import { useState, useEffect } from "react";
import GlassCard from "@/components/GlassCard";
import PageTransition from "@/components/PageTransition";
import { useTranslation } from "@/hooks/useTranslation";
import {
  LESSONS,
  getProgress,
  getProgressPercent,
  markLessonComplete,
} from "@/lib/academy/curriculum";
import type { Locale } from "@/lib/i18n/config";

function L(locale: Locale, obj: Record<Locale, string>) {
  return obj[locale] ?? obj.en;
}

export default function AcademyPage() {
  const { t, locale } = useTranslation();
  const [activeId, setActiveId] = useState(LESSONS[0].id);
  const [progress, setProgress] = useState<Record<string, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizDone, setQuizDone] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const lesson = LESSONS.find((l) => l.id === activeId) ?? LESSONS[0];
  const pct = getProgressPercent();

  const submitQuiz = () => {
    const allCorrect = lesson.quiz.every((q, i) => quizAnswers[i] === q.correct);
    if (allCorrect) {
      markLessonComplete(lesson.id);
      setProgress(getProgress());
    }
    setQuizDone(true);
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h1 className="text-center text-3xl font-bold text-[#00ff88]">{t.academy.title}</h1>
        <p className="mt-2 text-center text-gray-500">{t.academy.subtitle}</p>

        <GlassCard className="mt-8">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-gray-500">{t.academy.progress}</span>
            <span className="font-mono text-[#00ff88]">{pct}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-800">
            <div className="h-full bg-[#00ff88] transition-all" style={{ width: `${pct}%` }} />
          </div>
        </GlassCard>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-2">
            {LESSONS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setActiveId(l.id);
                  setQuizAnswers({});
                  setQuizDone(false);
                }}
                className={`w-full rounded-lg border px-4 py-3 text-start text-sm transition-all ${
                  activeId === l.id
                    ? "border-[#00ff88]/40 bg-[#00ff88]/10 text-[#00ff88]"
                    : "border-white/5 text-gray-400 hover:border-[#00aaff]/30"
                }`}
              >
                {progress[l.id] ? "✓ " : ""}
                {L(locale, l.title)}
              </button>
            ))}
          </div>

          <GlassCard className="lg:col-span-2">
            <span className="rounded bg-[#00aaff]/15 px-2 py-0.5 font-mono text-xs text-[#00aaff]">
              {lesson.level}
            </span>
            <h2 className="mt-3 text-xl font-bold text-white">{L(locale, lesson.title)}</h2>
            <p className="mt-4 leading-relaxed text-gray-400">{L(locale, lesson.content)}</p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="font-mono text-sm text-[#00ff88]">{t.academy.quiz}</h3>
              {lesson.quiz.map((q, qi) => (
                <div key={qi} className="mt-4">
                  <p className="text-sm text-white">{L(locale, q.q)}</p>
                  <div className="mt-2 space-y-2">
                    {q.options.map((opt, oi) => (
                      <label key={oi} className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                        <input
                          type="radio"
                          name={`q-${qi}`}
                          checked={quizAnswers[qi] === oi}
                          onChange={() => setQuizAnswers((a) => ({ ...a, [qi]: oi }))}
                        />
                        {L(locale, opt)}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={submitQuiz}
                className="mt-4 rounded bg-[#00ff88] px-6 py-2 font-mono text-sm font-bold text-black"
              >
                {t.academy.submit}
              </button>
              {quizDone && (
                <p className="mt-2 text-sm text-[#00aaff]">
                  {lesson.quiz.every((q, i) => quizAnswers[i] === q.correct)
                    ? t.academy.correct
                    : t.academy.incorrect}
                </p>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
}
