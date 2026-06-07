import { redirect } from "next/navigation";

export default function FileScanRedirect() {
  redirect("/scan?tab=file");
}
