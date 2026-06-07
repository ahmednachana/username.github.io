"use client";

import ToolLayout from "@/components/tools/ToolLayout";
import AssistantChat from "@/components/assistant/AssistantChat";
import { useTranslation } from "@/hooks/useTranslation";

export default function AssistantPage() {
  const { t } = useTranslation();
  return (
    <ToolLayout title={t.assistant.pageTitle} subtitle={t.assistant.pageSubtitle}>
      <AssistantChat />
    </ToolLayout>
  );
}
