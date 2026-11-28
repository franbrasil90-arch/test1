import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/data/guides.ts";
import { Arrow, Closer, Footer, JsonLd, Photo, Topbar } from "@/components/ui";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return { title: g.title, description: g.description };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);

  return (
    <>
      <section className="phero phero--img">
        <div className="phero__img">
          <Photo name={g.image} alt={g.imageAlt} priority ratio={g.image === "noite" ? "portrait" : "landscape"} />
        </div>
        <Topbar solid={false} />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <Link href="/guias">Guias</Link> / <span>{g.short}</span>
          </nav>
          <span className="tag tag--go">{g.readMinutes} min de leitura</span>
          <h1 style={{ marginTop: 12, fontSize: "clamp(46px, 12vw, 96px)" }}>{g.title}</h1>
          <p>{g.description}</p>
        </div>
      </section>
      <article className="wrap article">
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body?.map((b) => <p key={b}>{b}</p>)}
            {s.list && (
              <ul className="checks">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <div className="panel" style={{ marginTop: 40 }}>
          <h3>Agora, o combo certo</h3>
          <p style={{ marginTop: 8, color: "var(--muted)" }}>
            Em 1 minuto o teste mostra quais apps combinam com você e quanto cada um paga pra começar na sua cidade.
          </p>
          <Link href="/teste" className="btn btn--block" style={{ marginTop: 16 }}>
            Fazer o teste <Arrow />
          </Link>
        </div>
        <h2>Leia também</h2>
        <div className="guides" style={{ gridTemplateColumns: "1fr" }}>
          {others.map((o) => (
            <Link key={o.slug} href={`/guias/${o.slug}`} className="guidecard">
              <Photo name={o.image} alt="" ratio={o.image === "noite" ? "portrait" : "landscape"} sizes="112px" />
              <div className="guidecard__body">
                <div className="guidecard__kicker">{o.readMinutes} min</div>
                <h3>{o.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </article>
      <Closer />
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          inLanguage: "pt-BR",
          publisher: { "@type": "Organization", name: "Corre Certo" },
        }}
      />
    </>
  );
}
