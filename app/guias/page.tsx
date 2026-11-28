import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/data/guides.ts";
import { Closer, Footer, Photo, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Guias pra quem quer ser entregador",
  description: "Documentos, primeira semana, qual veículo escolher e como rodar em vários apps.",
};

export default function GuiasPage() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Guias</span>
          </nav>
          <h1>Guias</h1>
          <p>O que ninguém te explica antes de começar a entregar.</p>
        </div>
      </section>
      <main className="wrap" style={{ paddingBottom: 64 }}>
        <div className="guides">
          {guides.map((g) => (
            <Link key={g.slug} href={`/guias/${g.slug}`} className="guidecard">
              <Photo name={g.image} alt="" ratio={g.image === "noite" ? "portrait" : "landscape"} sizes="112px" />
              <div className="guidecard__body">
                <div className="guidecard__kicker">{g.readMinutes} min de leitura</div>
                <h3>{g.title}</h3>
                <p>{g.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Closer />
      <Footer />
    </>
  );
}
