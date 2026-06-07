"use client";

import PageTransition from "@/components/PageTransition";
import ToolsCommandCenter from "@/components/tools/ToolsCommandCenter";

export default function ToolsHubPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <ToolsCommandCenter />
      </div>
    </PageTransition>
  );
}
