import type { Platform } from "@/data/catalog.ts";

/* ─────────── icons ─────────── */
const st = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "square" as const };

export const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2.8}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const Check = ({ size = 16 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...st} strokeWidth={3.4}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const Moto = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <circle cx="5.5" cy="16.5" r="3.5" />
    <circle cx="18.5" cy="16.5" r="3.5" />
    <path d="M5.5 16.5l4-6h5l4 6M14 6h3l1.5 4.5M9 10.5L8 8H5" />
  </svg>
);
export const Bike = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <circle cx="5.5" cy="16.5" r="3.5" />
    <circle cx="18.5" cy="16.5" r="3.5" />
    <path d="M5.5 16.5L9 9h7l2.5 7.5M12 16.5L9 9M15 6h2.5l-1.5 3" />
  </svg>
);
export const Car = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <path d="M3 16v-4l2-5h14l2 5v4H3zM3 12h18" />
    <circle cx="7" cy="17" r="2" />
    <circle cx="17" cy="17" r="2" />
  </svg>
);
export const Pin = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const Clock = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Card = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="M3 10h18M7 15h4" />
  </svg>
);
export const Spark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
  </svg>
);
export const Home = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <path d="M4 11l8-6 8 6v9H4zM10 20v-5h4v5" />
  </svg>
);
export const Question = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...st} strokeWidth={2}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01" />
  </svg>
);

const BADGE_LABEL: Record<string, string> = { ifood: "iF", "99food": "99", keeta: "K", rappi: "R", lalamove: "LM", loggi: "Lg" };

/** App badge in the platform's own brand colour. */
export function Badge({ platform, size = "md" }: { platform: Platform; size?: "md" | "lg" | "xl" }) {
  const label = BADGE_LABEL[platform.slug] ?? platform.name.slice(0, 1);
  return (
    <span
      className={`badge${size === "lg" ? " badge--lg" : size === "xl" ? " badge--xl" : ""}`}
      style={{ background: platform.brand, color: platform.onBrand }}
      aria-hidden="true"
    >
      {label}
    </span>
  );
}

