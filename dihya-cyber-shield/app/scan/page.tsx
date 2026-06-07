"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ScannerPanel from "@/components/ScannerPanel";
import CyberLoader from "@/components/CyberLoader";

function ScanContent() {
  const params = useSearchParams();
  const tab = params?.get("tab") === "file" ? "file" : "url";
  return <ScannerPanel initialTab={tab} />;
}

export default function ScanPage() {
  return (
    <Suspense fallback={<CyberLoader />}>
      <ScanContent />
    </Suspense>
  );
}
