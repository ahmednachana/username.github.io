"use client";

import Image from "next/image";
import { useTranslation } from "@/hooks/useTranslation";
import { ARCHITECT_PHOTO } from "@/lib/constants/profile";

export default function CommanderProfile({
  size = "lg",
  hologram = false,
}: {
  size?: "sm" | "lg";
  hologram?: boolean;
}) {
  const { t } = useTranslation();
  const dim = size === "lg" ? "h-44 w-44 sm:h-52 sm:w-52" : "h-10 w-10";

  return (
    <div className={`flex flex-col items-center gap-3 ${size === "lg" ? "" : "flex-row gap-2"}`}>
      <div
        className={`profile-frame profile-glow relative overflow-hidden bg-[#0a0c10] ${dim} ${size === "lg" ? "rounded-2xl" : "rounded-full"} ${hologram ? "profile-hologram" : ""}`}
      >
        <Image
          src={ARCHITECT_PHOTO}
          alt={t.home.madeBy}
          fill
          priority={size === "lg"}
          sizes={size === "lg" ? "208px" : "40px"}
          className="object-cover object-[center_15%]"
        />
        {hologram && (
          <>
            <div className="hologram-scan absolute inset-0 pointer-events-none opacity-60" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0c10] via-[#0a0c10]/80 to-transparent px-2 py-2">
              <p className="text-center font-mono text-[8px] tracking-widest text-safe/80">ID: AY-ARCHITECT</p>
            </div>
          </>
        )}
      </div>
      {size === "lg" && (
        <div className="text-center">
          <p className="font-mono text-base font-bold text-safe">{t.home.madeBy}</p>
          <p className="mt-1 text-[10px] tracking-wider text-muted">{t.home.architectRole}</p>
          <p className="mt-1 font-mono text-[9px] text-accent/70">{t.home.architectStatus}</p>
        </div>
      )}
      {size === "sm" && (
        <p className="font-mono text-[10px] text-safe">{t.home.madeBy}</p>
      )}
    </div>
  );
}
