"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { useSettings } from "@/lib/settings/context";
import { playBootSound } from "@/sounds/engine";
import LoadingSplash from "@/components/LoadingSplash";

export default function BootScreen() {
  const { t } = useTranslation();
  const { completeBoot, settings } = useSettings();
  const [idx, setIdx] = useState(0);
  const steps = t.boot.steps;

  useEffect(() => {
    if (settings.soundEnabled) playBootSound();
  }, [settings.soundEnabled]);

  useEffect(() => {
    if (idx >= steps.length) {
      const t2 = setTimeout(completeBoot, 500);
      return () => clearTimeout(t2);
    }
    const iv = setInterval(() => setIdx((i) => i + 1), 380);
    return () => clearInterval(iv);
  }, [idx, steps.length, completeBoot]);

  return <LoadingSplash showSteps steps={steps.slice(0, idx)} />;
}
