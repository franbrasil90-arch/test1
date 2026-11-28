import Link from "next/link";
import { SAMPLE_DATA, cities, getPlatform, platforms, programs } from "@/data/catalog.ts";
import { guides } from "@/data/guides.ts";
import { Arrow, Badge, Check } from "./bits";

export * from "./bits";

export const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

/* ─────────── brand ─────────── */
export function LogoMark() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M45 18.5A18 18 0 1 0 48.5 41" fill="none" stroke="#19e27a" strokeWidth="7.5" strokeLinecap="square" />
      <path d="M24.5 32.5l6 6L45 24" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo">
      <LogoMark />
      <span>
        Corre<em>Certo</em>
      </span>
    </Link>
  );
}

export function Topbar({ solid = true, cta = true }: { solid?: boolean; cta?: boolean }) {
  return (
    <header className={`topbar${solid ? " topbar--solid" : ""}`}>
      <div className="wrap topbar__in">
        <Logo />
        <nav className="nav" aria-label="Principal">
          <Link href="/apps">Apps</Link>
          <Link href="/cidades">Cidades</Link>
          <Link href="/bonus">Bônus</Link>
          <Link href="/guias">Guias</Link>
          <Link href="/como-funciona">Como funciona</Link>
        </nav>
        {cta && (
          <Link href="/teste" className="btn topbar__cta">
            Fazer o teste
          </Link>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <Logo />
        <div className="footer__cols">
          <div>
            <p className="footer__h">Apps</p>
            <ul>
              {platforms.map((p) => (
                <li key={p.slug}>
                  <Link href={`/apps/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__h">Cidades</p>
            <ul>
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link href={`/cidades/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
              <li>
                <Link href="/bonus">Bônus da semana</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer__h">Guias</p>
            <ul>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guias/${g.slug}`}>{g.short}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__h">Corre Certo</p>
            <ul>
              <li>
                <Link href="/teste">Fazer o teste</Link>
              </li>
              <li>
                <Link href="/como-funciona">Como funciona</Link>
              </li>
              <li>
                <Link href="/termos">Termos de uso</Link>
              </li>
              <li>
                <Link href="/privacidade">Privacidade</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer__legal">
          <p>
            O Corre Certo é independente e não tem vínculo com nenhum aplicativo. As marcas citadas pertencem aos seus
            titulares e são usadas apenas para identificação. Bônus, requisitos e prazos são definidos pelos apps e
            podem mudar a qualquer momento: confirme sempre no app.
          </p>
          <p>© 2026 Corre Certo. Feito no Brasil, do lado de quem entrega.</p>
        </div>
      </div>
    </footer>
  );
}

export function Sample() {
  if (!SAMPLE_DATA) return null;
  return (
    <span className="sample" title="Valores ilustrativos até a validação do inventário de bônus">
      Dados de exemplo
    </span>
  );
}

/** Responsive WebP photo (480/960 widths). */
export function Photo({
  name,
  alt,
  priority = false,
  sizes = "100vw",
  className,
  ratio = "landscape",
}: {
  name: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  ratio?: "landscape" | "portrait";
}) {
  const [w, h] = ratio === "portrait" ? [960, 1200] : [960, 768];
  return (
    <img
      className={className}
      src={`/img/${name}-960.webp`}
      srcSet={`/img/${name}-480.webp 480w, /img/${name}-960.webp 960w`}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}

export function Ticker({ city = "sao-paulo" }: { city?: string }) {
  const items = programs
    .filter((p) => p.city === city && p.courierBonus > 0)
    .sort((a, b) => b.courierBonus - a.courierBonus)
    .map((p) => {
      const pl = getPlatform(p.platform)!;
      return { key: p.platform, text: `${pl.name} até ${brl(p.courierBonus)}`, color: pl.brand };
    });
  const extra = [
    { key: "a", text: "Bônus atualizados toda semana", color: "#111" },
    { key: "b", text: "Teste grátis em 1 minuto", color: "#fffcf6" },
  ];
  const loop = [...items, ...extra];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[...loop, ...loop].map((it, i) => (
          <span className="ticker__item" key={`${it.key}-${i}`}>
            <span className="dot" style={{ background: it.color }} />
            {it.text}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BonusBoard({ city, limit, link = true }: { city: string; limit?: number; link?: boolean }) {
  const rows = programs
    .filter((p) => p.city === city)
    .sort((a, b) => b.courierBonus - a.courierBonus)
    .slice(0, limit);
  const c = cities.find((x) => x.slug === city)!;
  return (
    <div className="board">
      <div className="board__head">
        <span>Bônus pra começar · {c.name}</span>
        <Sample />
      </div>
      {rows.map((r) => {
        const p = getPlatform(r.platform)!;
        const inner = (
          <>
            <Badge platform={p} />
            <div>
              <div className="brow__name">
                {p.name}
                {r.hot && <span className="hot">Em alta</span>}
              </div>
              <div className="brow__cond">{r.condition}</div>
            </div>
            {r.courierBonus > 0 ? (
              <div className="brow__val">
                <small>até</small>
                {brl(r.courierBonus)}
              </div>
            ) : (
              <div className="brow__val brow__val--none">Sem bônus agora</div>
            )}
          </>
        );
        return link ? (
          <Link className="brow" href={`/cidades/${city}/${p.slug}`} key={r.platform}>
            {inner}
          </Link>
        ) : (
          <div className="brow" key={r.platform}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}

export function Closer({ title = "Bora pro corre?", text }: { title?: string; text?: string }) {
  return (
    <section className="section green closer">
      <div className="wrap">
        <h2>{title}</h2>
        <p>{text ?? "6 perguntas, 1 minuto. No final você recebe seu combo de apps e o passo a passo de cada cadastro."}</p>
        <Link href="/teste" className="btn btn--ink btn--block" style={{ maxWidth: 440 }}>
          Começar o teste grátis <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
