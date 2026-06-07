export type ToolCategory = "threat" | "identity" | "network" | "intel" | "platform";

export interface ToolItem {
  id: string;
  href: string;
  category: ToolCategory;
  featured?: boolean;
  icon: string;
  color: string;
  accent: "green" | "blue" | "red";
}

export const TOOL_CATALOG: ToolItem[] = [
  { id: "url", href: "/scan?tab=url", category: "threat", featured: true, icon: "◈", color: "#00E5A0", accent: "green" },
  { id: "file", href: "/scan?tab=file", category: "threat", icon: "⬡", color: "#2B7EFE", accent: "blue" },
  { id: "qr", href: "/tools/qr", category: "threat", icon: "▣", color: "#00E5A0", accent: "green" },
  { id: "sandbox", href: "/browser", category: "threat", icon: "🛡", color: "#2B7EFE", accent: "blue" },
  { id: "scam", href: "/tools/scam", category: "threat", icon: "⚠", color: "#ff0044", accent: "red" },
  { id: "download", href: "/tools/download", category: "threat", icon: "⬇", color: "#FFB74D", accent: "red" },
  { id: "social", href: "/tools/social", category: "identity", icon: "👤", color: "#6C3BFF", accent: "blue" },
  { id: "password", href: "/tools/password", category: "identity", icon: "🔑", color: "#00aaff", accent: "blue" },
  { id: "email", href: "/tools/email", category: "identity", icon: "✉", color: "#00ff88", accent: "green" },
  { id: "browser", href: "/tools/browser", category: "identity", icon: "◎", color: "#00aaff", accent: "blue" },
  { id: "wifi", href: "/scan/wifi", category: "network", icon: "📡", color: "#00aaff", accent: "blue" },
  { id: "domain", href: "/tools/domain", category: "intel", icon: "🌐", color: "#00ff88", accent: "green" },
  { id: "cybermap", href: "/cyber-map", category: "intel", icon: "🗺", color: "#2B7EFE", accent: "blue" },
  { id: "assistant", href: "/assistant", category: "platform", icon: "🤖", color: "#00aaff", accent: "blue" },
  { id: "academy", href: "/academy", category: "platform", icon: "📚", color: "#00ff88", accent: "green" },
  { id: "dashboard", href: "/dashboard", category: "platform", icon: "◉", color: "#ff0044", accent: "red" },
];

export const CATEGORY_ORDER: ToolCategory[] = ["threat", "identity", "network", "intel", "platform"];

export function getToolsByCategory(category: ToolCategory) {
  return TOOL_CATALOG.filter((t) => t.category === category);
}

export function getFeaturedTool() {
  return TOOL_CATALOG.find((t) => t.featured);
}
