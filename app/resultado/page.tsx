import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCity, vehicleLabel } from "@/data/catalog.ts";
import { parseProfile, recommend } from "@/lib/recommend.ts";
import type { Hours } from "@/lib/recommend.ts";
import { Arrow, Badge, Footer, Photo, Sample, Topbar, brl } from "@/components/ui";

export const metadata: Metadata = {
  title: "Seu combo de apps",
  robots: { index: false },
};

const hoursLabel: Record<Hours, string> = {
  ate15: "Até 15h/semana",
  "15a30": "15 a 30h/semana",
  "30a45": "30 a 45h/semana",
  "45mais": "+45h/semana",
};

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const profile = parseProfile(params);
  if (!profile) redirect("/teste");

  const city = getCity(profile.city);
  const { picks, alreadyUsing, blockedByLicense } = recommend(profile);
  const share = encodeURIComponent(
    "Fiz um teste rapidinho que mostra quais apps de entrega estão pagando melhor na cidade. Faz aí: https://correcerto.com.br",
  );

  return (
    <>
      <section className="phero phero--img">
        <div className="phero__img">
          <Photo name={city?.image ?? "noite"} alt="" priority ratio={city?.image === "sp-moto" || !city ? "portrait" : "landscape"} />
        </div>
        <Topbar solid={false} cta={false} />
        <div className="wrap phero__body">
          <span className="tag tag--go">Resultado pronto</span>
          <h1 style={{ marginTop: 14 }}>
            {picks.length > 0 ? <>Seu combo em {city?.name ?? "sua cidade"}</> : <>Quase lá</>}
          </h1>
          <div className="tags">
            <span className="tag" style={{ color: "var(--white)" }}>{vehicleLabel[profile.vehicle]}</span>
            <span className="tag" style={{ color: "var(--white)" }}>{hoursLabel[profile.hours]}</span>
            {alreadyUsing.length > 0 && (
              <span className="tag" style={{ color: "var(--white)" }}>Já usa {alreadyUsing.map((p) => p.name).join(" + ")}</span>
            )}
            <Sample />
          </div>
          {picks.length > 0 && (
            <p>
              {picks.length === 1 ? "Este é o app" : `Estes são os ${picks.length} apps`} que mais combinam com você
              agora. Cadastre {picks.length === 1 ? "nele" : "em todos de uma vez"}: você começa no que aprovar primeiro.
            </p>
          )}
        </div>
      </section>

      <main className="wrap" style={{ paddingBottom: 64 }}>
        {blockedByLicense.length > 0 && (
          <div className="notice">
            <b>
              {profile.vehicle === "moto"
                ? "Pra entregar de moto, os apps pedem CNH A."
                : "Pra entregar de carro, os apps pedem CNH B."}
            </b>
            <p>Enquanto a CNH não sai, dá pra começar de bike: vários apps aceitam e não pedem habilitação.</p>
            <div className="row-btns">
              <Link
                className="btn"
                href={`/resultado?${new URLSearchParams({
                  cidade: profile.city,
                  veiculo: "bike",
                  horas: profile.hours,
                  objetivo: profile.goal,
                  usa: profile.using.join(","),
                }).toString()}`}
              >
                Ver apps pra bike <Arrow />
              </Link>
              <Link className="btn btn--white" href="/teste">
                Refazer o teste
              </Link>
            </div>
          </div>
        )}

        {picks.length > 0 && (
          <div className="picks">
            {picks.map((r, i) => {
              const bonus = r.program && r.program.courierBonus > 0 ? r.program : undefined;
              return (
                <article className="pick" key={r.platform.slug}>
                  <div className="pick__top" style={{ background: r.platform.brand, color: r.platform.onBrand }}>
                    <Badge platform={r.platform} size="lg" />
                    <div>
                      <div className="pick__rank">{i === 0 ? "Comece por aqui" : `Opção ${i + 1}`}</div>
                      <h2 className="pick__name">{r.platform.name}</h2>
                    </div>
                  </div>
                  <div className="pick__body">
                    <p className="pick__why">{r.reason}</p>
                    <div className="stats">
                      <div className="stat">
                        <small>Bônus pra começar</small>
                        <b>{bonus ? brl(bonus.courierBonus) : "—"}</b>
                        <span>{bonus ? bonus.condition : "Sem campanha agora"}</span>
                      </div>
                      <div className="stat">
                        <small>Aprovação</small>
                        <b>
                          {r.platform.approvalDays[0]}–{r.platform.approvalDays[1]} dias
                        </b>
                        <span>estimativa</span>
                      </div>
                    </div>
                    <details>
                      <summary>O que ter em mãos ({r.platform.requirements.length} itens)</summary>
                      <ul className="checks">
                        {r.platform.requirements.map((req) => (
                          <li key={req}>{req}</li>
                        ))}
                      </ul>
                    </details>
                    <a className="btn btn--block" href={`/r/${r.platform.slug}-${profile.city}`} rel="nofollow">
                      Cadastrar no {r.platform.name} <Arrow />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {picks.length > 0 && (
          <div className="panel" style={{ marginTop: 26 }}>
            <h3>Dica de quem já roda</h3>
            <p style={{ marginTop: 8, color: "var(--muted)" }}>
              Separe os documentos antes de abrir o primeiro cadastro: foto nítida, com boa luz e sem reflexo. É o motivo
              mais comum de cadastro voltar pra correção.
            </p>
            <Link href="/guias/documentos-para-ser-entregador" className="btn btn--white" style={{ marginTop: 16 }}>
              Ver checklist completo <Arrow />
            </Link>
          </div>
        )}

        <div className="row-btns" style={{ marginTop: 26 }}>
          <a className="btn btn--ink" href={`https://wa.me/?text=${share}`} target="_blank" rel="noopener noreferrer">
            Mandar pra um amigo
          </a>
          <Link className="btn btn--white" href="/teste">
            Refazer o teste
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
