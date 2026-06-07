import { NextRequest } from "next/server";
import { assistantSchema } from "@/lib/validators";
import { getAssistantResponse } from "@/lib/assistant/knowledgeBase";
import { checkRateLimit } from "@/utils/rateLimit";
import { apiSuccess, apiError } from "@/lib/apiResponse";

export async function POST(request: NextRequest) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anon";
    if (!checkRateLimit(ip).allowed) return apiError("Rate limit exceeded", 429);

    const parsed = assistantSchema.safeParse(await request.json());
    if (!parsed.success) return apiError("Validation failed", 400, parsed.error.flatten());

    const reply = getAssistantResponse(parsed.data.message, parsed.data.locale);
    return apiSuccess({ reply });
  } catch (e) {
    return apiError(e instanceof Error ? e.message : "Assistant failed", 500);
  }
}
