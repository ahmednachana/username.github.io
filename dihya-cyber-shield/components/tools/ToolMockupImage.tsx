"use client";

import { ToolArtSvg } from "@/components/tools/ToolArtSvg";

interface ToolMockupImageProps {
  toolId: string;
  className?: string;
}

export default function ToolMockupImage({ toolId, className = "" }: ToolMockupImageProps) {
  return (
    <div className={`relative h-36 w-full overflow-hidden border-b border-[var(--accent)]/10 ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/5 to-transparent" />
      <ToolArtSvg toolId={toolId} />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(transparent_60%,rgba(10,12,16,0.95))]" />
      <span className="absolute bottom-2 start-3 font-mono text-[9px] uppercase tracking-widest text-accent/60">
        AY · {toolId}
      </span>
    </div>
  );
}
