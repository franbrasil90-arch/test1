const s = { fill: "none", strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const IconBonus = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" stroke="#c6ff3a" {...s}>
    <path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9c-2-4-6-4-6-1.5S9 9 12 9zm0 0c2-4 6-4 6-1.5S15 9 12 9z" />
  </svg>
);
export const IconCheckList = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" stroke="#c6ff3a" {...s}>
    <path d="M4 6l2 2 3-3M4 13l2 2 3-3M13 7h7M13 14h7M4 20h16" />
  </svg>
);
export const IconCombo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" stroke="#c6ff3a" {...s}>
    <rect x="3" y="3" width="8" height="8" rx="2" />
    <rect x="13" y="3" width="8" height="8" rx="2" />
    <rect x="8" y="13" width="8" height="8" rx="2" />
  </svg>
);
export const IconCheck = ({ color = "#0d0f12" }: { color?: string }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" stroke={color} {...s} strokeWidth={3.2}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
export const IconFlag = () => (
  <svg viewBox="0 0 26 26" className="flag" aria-hidden="true">
    <circle cx="13" cy="13" r="13" fill="#c6ff3a" />
    <path d="M9 19V7m0 0h8l-2 3 2 3H9" fill="none" stroke="#0d0f12" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const IconBolt = () => (
  <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="#c6ff3a" />
    <path d="M13 5l-6 8h5l-1 6 6-8h-5z" fill="#0d0f12" />
  </svg>
);
