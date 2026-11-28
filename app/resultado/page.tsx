import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCity } from "@/data/catalog.ts";
import { parseProfile, recommend } from "@/lib/recommend.ts";
import type { Hours } from "@/lib/recommend.ts";
import { AppTile } from "@/components/AppTile";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SampleBadge } from "@/components/SampleBadge";
import { IconBolt } from "@/components/icons";

export const metadata: Metadata = {
  title: "Seu combo de apps",
  robots: { index: false },
};

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;
const hoursLabel: Record<Hours, string> = {
  ate15: "até 15h por semana",
  "15a30": "15 a 30h por semana",
  "30a45": "30 a 45h por semana",
  "45mais": "mais de 45h por semana",
};
const vehicleLabel = { moto: "Moto", bike: "Bike", carro: "Carro" };

export default async function ResultPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const profile = parseProfile(params);
  if (!profile) redirect("/quiz");

  const city = getCity(profile.city);
  const cityName = city?.name ?? "sua cidade";
  const { picks, alreadyUsing, blockedByLicense } = recommend(profile);

  const shareText = encodeURIComponent(
    "Fiz um teste rapidinho que mostra quais apps de entrega estão pagando melhor na cidade. Faz aí: https://correcerto.com.br",
  );

  return (
    <>
      <section className="result-hero">
        <Header />
        <div className="wrap">
          <span className="chip">
            <span className="dot" aria-hidden="true" />
            Resultado pronto
          </span>
          <h1>
            {picks.length > 0 ? (
              <>Seu combo em {cityName}.</>
            ) : (
              <>Quase lá.</>
            )}
          </h1>
          <div className="tags">
            <span className="chip">{vehicleLabel[profile.vehicle]}</span>
            <span className="chip">{hoursLabel[profile.hours]}</span>
            {alreadyUsing.length > 0 && (
              <span className="chip">Já usa: {alreadyUsing.map((p) => p.name).join(", ")}</span>
            )}
            <SampleBadge />
          </div>
          {picks.length > 0 && (
            <p>
              {picks.length === 1 ? "Este é o app" : `Estes são os ${picks.length} apps`} que mais combinam com você
              agora. Cadastre {picks.length === 1 ? "nele" : "em todos ao mesmo tempo"}: você começa no que aprovar
              primeiro.
            </p>
          )}
        </div>
      </section>

      <main className="wrap" style={{ paddingBottom: 64 }}>
        {blockedByLicense.length > 0 && (
          <div className="notice" style={{ marginTop: 24 }}>
            <b>
              {profile.vehicle === "moto"
                ? "Pra entregar de moto, os apps pedem CNH categoria A."
                : "Pra entregar de carro, os apps pedem CNH categoria B."}
            </b>
            <p>
              Enquanto a CNH não sai, dá pra começar de <strong>bike</strong>: vários apps aceitam e não pedem
              habilitação.
            </p>
            <div className="share">
              <Link
                className="btn btn--dark"
                href={`/resultado?${new URLSearchParams({
                  cidade: profile.city,
                  veiculo: "bike",
                  horas: profile.hours,
                  objetivo: profile.goal,
                  usa: profile.using.join(","),
                }).toString()}`}
              >
                Ver apps pra bike <span className="arrow" aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn--ghost" href="/quiz">
                Refazer o teste
              </Link>
            </div>
          </div>
        )}

        {picks.length > 0 && (
          <div className="picks">
            {picks.map((r, i) => {
              const bonus = r.program && r.program.courierBonus > 0 ? r.program : undefined;
              const href = `/r/${r.platform.slug}-${profile.city}`;
              return (
                <article className="pick" key={r.platform.slug}>
                  <div className="pick__head">
                    <AppTile platform={r.platform} size="lg" />
                    <div>
                      <div className="pick__rank">{i === 0 ? "Comece por aqui" : `Opção ${i + 1}`}</div>
                      <h2 className="pick__name">{r.platform.name}</h2>
                    </div>
                  </div>
                  <p className="pick__why">{r.reason}</p>
                  <div className="pick__stats">
                    <div className="stat">
                      <small>Bônus pra começar</small>
                      <b>{bonus ? `até ${brl(bonus.courierBonus)}` : "Sem bônus agora"}</b>
                      <span>{bonus ? bonus.condition : city ? "Avisamos quando abrir" : "Varia por cidade"}</span>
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
                    <summary>O que você precisa ter em mãos</summary>
                    <ul>
                      {r.platform.requirements.map((req) => (
                        <li key={req}>{req}</li>
                      ))}
                    </ul>
                  </details>
                  <div className="pick__cta">
                    <a className="btn btn--block" href={href} rel="nofollow">
                      Cadastrar no {r.platform.name} <span className="arrow" aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {picks.length > 0 && (
          <div className="tip">
            <IconBolt />
            <div>
              <b>Dica de quem já roda</b>
              <p>
                Separe os documentos antes de abrir o primeiro cadastro: foto nítida, com boa luz e sem reflexo. É o
                motivo mais comum de cadastro voltar pra correção.
              </p>
            </div>
          </div>
        )}

        <div className="share">
          <a className="btn btn--dark" href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">
            Mandar pra um amigo no WhatsApp
          </a>
          <Link className="btn btn--ghost" href="/quiz">
            Refazer o teste
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
