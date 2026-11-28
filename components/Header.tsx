import Link from "next/link";
import { Logo, LogoOnPaper } from "./Logo";

export function Header({ tone = "dark" }: { tone?: "dark" | "paper" }) {
  return (
    <header className="wrap header">
      {tone === "dark" ? <Logo /> : <LogoOnPaper />}
      <Link href="/bonus" className="header__link">
        Bônus da semana
      </Link>
    </header>
  );
}
