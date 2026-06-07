"use client";

import { ReactNode } from "react";
import PageTransition from "@/components/PageTransition";

interface ToolLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export default function ToolLayout({ title, subtitle, children }: ToolLayoutProps) {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="text-center text-3xl font-bold text-[#00ff88]">{title}</h1>
        <p className="mt-2 text-center text-gray-500">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </PageTransition>
  );
}
