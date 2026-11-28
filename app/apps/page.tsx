import type { Metadata } from "next";
import Link from "next/link";
import { platforms, vehicleLabel } from "@/data/catalog.ts";
import { Arrow, Badge, Closer, Footer, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Apps de entrega: compare e escolha",
  description: "Compare iFood, 99Food, Keeta, Rappi, Lalamove e Loggi: veículos aceitos, tempo de aprovação e pra quem cada um combina.",
};

export default function AppsPage() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Apps</span>
          </nav>
          <h1>Os apps</h1>
          <p>O que cada app pede, quanto tempo leva pra aprovar e pra quem ele combina.</p>
        </div>
      </section>
      <main className="wrap" style={{ paddingTop: 28, paddingBottom: 64, display: "grid", gap: 16 }}>
        {platforms.map((p) => (
          <Link key={p.slug} href={`/apps/${p.slug}`} className="panel" style={{ textDecoration: "none", borderLeft: `10px solid ${p.brand}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Badge platform={p} size="lg" />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 38 }}>{p.name}</h3>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)" }}>
                  {p.vehicles.map((v) => vehicleLabel[v]).join(" · ")} · aprovação {p.approvalDays[0]}–{p.approvalDays[1]} dias
                </div>
              </div>
              <span className="arrow-box"><Arrow /></span>
            </div>
            <p style={{ marginTop: 12, color: "var(--muted)" }}>{p.pitch}</p>
          </Link>
        ))}
      </main>
      <Closer />
      <Footer />
    </>
  );
}
