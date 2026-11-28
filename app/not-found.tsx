import Link from "next/link";
import { Arrow, Footer, Topbar } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <div className="dark">
        <Topbar />
        <main className="wrap nf" style={{ paddingTop: 40, paddingBottom: 80 }}>
          <span className="tag tag--go">Erro 404</span>
          <h1 style={{ fontSize: "clamp(64px, 18vw, 140px)", marginTop: 14 }}>Rota errada.</h1>
          <p style={{ marginTop: 14, color: "var(--muted-ink)", maxWidth: "28em" }}>
            Essa página não existe ou mudou de endereço. Bora voltar pro caminho certo.
          </p>
          <div className="row-btns">
            <Link href="/" className="btn btn--on-dark">Ir pro início <Arrow /></Link>
            <Link href="/teste" className="btn btn--white">Fazer o teste</Link>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
