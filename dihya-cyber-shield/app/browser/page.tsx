import { Suspense } from "react";
import AYBrowser from "@/components/browser/AYBrowser";
import CyberLoader from "@/components/CyberLoader";

export default function BrowserPage() {
  return (
    <Suspense fallback={<CyberLoader />}>
      <AYBrowser />
    </Suspense>
  );
}
