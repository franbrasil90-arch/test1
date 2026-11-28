import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo />
        <nav aria-label="Rodapé">
          <Link href="/quiz">Descobrir meus apps</Link>
          <Link href="/bonus">Bônus da semana</Link>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos</Link>
        </nav>
        <p>
          O Corre Certo é independente e não tem vínculo com nenhum aplicativo. As marcas citadas pertencem aos seus
          donos. Valores de bônus e prazos são informados pelos apps e podem mudar a qualquer momento: confira sempre
          no app antes de começar.
        </p>
        <p>© 2026 Corre Certo</p>
      </div>
    </footer>
  );
}
