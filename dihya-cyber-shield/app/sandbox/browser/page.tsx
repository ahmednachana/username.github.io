import { redirect } from "next/navigation";

export default async function SandboxRedirect({
  searchParams,
}: {
  searchParams: Promise<{ url?: string }>;
}) {
  const { url } = await searchParams;
  redirect(url ? `/browser?url=${encodeURIComponent(url)}` : "/browser");
}
