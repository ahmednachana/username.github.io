"use client";

import { useCallback, useMemo } from "react";
import { useSettings } from "@/lib/settings/context";
import {
  playBootSound,
  playScanStart,
  playScanStep,
  playScanPulse,
  playCompleteSound,
  playHoverTick,
  playToolSelect,
} from "@/sounds/engine";
import type { ThreatStatus } from "@/lib/threatScorer";

export function useSound() {
  const { settings } = useSettings();
  const on = settings.soundEnabled;

  const boot = useCallback(() => { if (on) playBootSound(); }, [on]);
  const scanStart = useCallback(() => { if (on) playScanStart(); }, [on]);
  const scanStep = useCallback((i?: number) => { if (on) playScanStep(i); }, [on]);
  const scanPulse = useCallback(() => { if (on) playScanPulse(); }, [on]);
  const complete = useCallback(
    (status: ThreatStatus = "SAFE") => { if (on) playCompleteSound(status); },
    [on]
  );
  const hover = useCallback(() => { if (on) playHoverTick(); }, [on]);
  const select = useCallback(() => { if (on) playToolSelect(); }, [on]);

  return useMemo(
    () => ({ enabled: on, boot, scanStart, scanStep, scanPulse, complete, hover, select }),
    [on, boot, scanStart, scanStep, scanPulse, complete, hover, select]
  );
}
