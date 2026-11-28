import Link from "next/link";

export function LogoMark({ className = "logo__mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0d0f12" />
      <path d="M44 19.5A17 17 0 1 0 47.5 40" fill="none" stroke="#c6ff3a" strokeWidth="7" strokeLinecap="round" />
      <path d="M25 32.5l5.5 5.5L45 23.5" fill="none" stroke="#f6f4ee" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Corre Certo, página inicial">
      <LogoMark />
      <span>
        corre<span style={{ color: "var(--lime)" }}>certo</span>
      </span>
    </Link>
  );
}

export function LogoOnPaper() {
  return (
    <Link href="/" className="logo" aria-label="Corre Certo, página inicial">
      <LogoMark />
      <span>
        corre<span style={{ color: "var(--lime-deep)" }}>certo</span>
      </span>
    </Link>
  );
}
