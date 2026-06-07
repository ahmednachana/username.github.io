import { getDashboardStats } from "@/services/scanService";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function GET() {
  try {
    return apiSuccess(await getDashboardStats());
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "Stats failed", 500);
  }
}
