import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/data/catalog.ts";
import { Arrow, Closer, Footer, Photo, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cidades: apps de entrega em SP, Rio e BH",
  description: "Bônus, apps e dicas pra começar a fazer entregas em São Paulo, Rio de Janeiro e Belo Horizonte.",
};

export default function CidadesPage() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Cidades</span>
          </nav>
          <h1>Cidades</h1>
          <p>Cada cidade tem seus apps fortes, seus bônus e seus horários. Escolha a sua.</p>
        </div>
      </section>
      <main className="wrap" style={{ paddingBottom: 64 }}>
        <div className="cities">
          {cities.map((c) => (
            <Link key={c.slug} href={`/cidades/${c.slug}`} className="citycard">
              <Photo name={c.image} alt={c.imageAlt} ratio={c.image === "sp-moto" ? "portrait" : "landscape"} sizes="(min-width: 700px) 33vw, 100vw" />
              <div className="citycard__body">
                <div>
                  <span className="citycard__uf">{c.uf}</span>
                  <h3>{c.name}</h3>
                </div>
                <span className="arrow-box"><Arrow /></span>
              </div>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: 26, color: "var(--muted)" }}>
          Sua cidade não está aqui? O <Link href="/teste">teste</Link> mostra os apps que atendem o Brasil todo.
        </p>
      </main>
      <Closer />
      <Footer />
    </>
  );
}
