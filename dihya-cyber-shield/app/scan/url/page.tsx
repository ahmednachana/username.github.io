import { redirect } from "next/navigation";

export default function UrlScanRedirect() {
  redirect("/scan?tab=url");
}
