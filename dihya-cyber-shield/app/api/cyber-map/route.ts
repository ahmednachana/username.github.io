import { getCyberMapFeed } from "@/lib/cybermap/feed";
import { apiSuccess } from "@/lib/apiResponse";

export async function GET() {
  const events = getCyberMapFeed();
  return apiSuccess({ events, updatedAt: new Date().toISOString(), count: events.length });
}
