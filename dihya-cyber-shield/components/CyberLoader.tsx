"use client";

export default function CyberLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-16">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#00ff88]/30 border-t-[#00ff88]" />
      <p className="mt-4 font-mono text-sm text-[#00aaff]">{label}</p>
    </div>
  );
}
