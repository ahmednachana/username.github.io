import { NextRequest } from "next/server";
import { historyFilterSchema } from "@/lib/validators";
import { getScanHistory } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = historyFilterSchema.safeParse({
      status: searchParams.get("status") ?? undefined,
      type: searchParams.get("type") ?? undefined,
      limit: searchParams.get("limit") ?? undefined,
    });
    if (!parsed.success) return apiError("Invalid filters", 400);

    const scans = await getScanHistory(parsed.data);
    return apiSuccess({ scans });
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "History failed", 500);
  }
}
