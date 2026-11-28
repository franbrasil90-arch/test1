import type { Platform } from "@/data/catalog.ts";

export function AppTile({ platform, size = "md" }: { platform: Platform; size?: "md" | "lg" }) {
  const initials = platform.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2);
  return (
    <span className={`tile tone-${platform.tone}${size === "lg" ? " tile--lg" : ""}`} aria-hidden="true">
      {initials}
    </span>
  );
}
