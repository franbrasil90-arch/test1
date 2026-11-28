import { getPlatform, getProgram } from "@/data/catalog.ts";
import { AppTile } from "./AppTile";
import { IconFlag } from "./icons";
import { SampleBadge } from "./SampleBadge";

const brl = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

/** Result-card preview over a dashed route. Pure HTML + inline SVG, no images. */
export function HeroVisual() {
  const combo = ["99food", "ifood", "keeta"].map((slug) => ({
    platform: getPlatform(slug)!,
    program: getProgram(slug, "sao-paulo"),
  }));

  return (
    <div className="hv" aria-label="Exemplo de resultado do teste">
      <svg className="hv__route" viewBox="0 0 480 520" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M30 500 C 80 380, 10 300, 120 250 S 300 230, 330 140 S 430 40, 460 20"
          fill="none"
          stroke="#20242b"
          strokeWidth="38"
          strokeLinecap="round"
        />
        <path
          className="lane"
          d="M30 500 C 80 380, 10 300, 120 250 S 300 230, 330 140 S 430 40, 460 20"
          fill="none"
          stroke="#c6ff3a"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.85"
        />
        <circle cx="30" cy="500" r="11" fill="#0d0f12" stroke="#c6ff3a" strokeWidth="5" />
        <circle cx="460" cy="20" r="11" fill="#c6ff3a" />
      </svg>

      <div className="sticker">
        <small>Seu combo</small>3 apps
      </div>

      <div className="card-result">
        <div className="card-result__top">
          <span>São Paulo · Moto · 40h/semana</span>
        </div>
        <h3>Seu combo da semana</h3>
        <div style={{ margin: "-6px 0 10px" }}>
          <SampleBadge />
        </div>
        {combo.map(({ platform, program }) => (
          <div className="app-row" key={platform.slug}>
            <AppTile platform={platform} />
            <div>
              <div className="app-row__name">{platform.name}</div>
              <div className="app-row__meta">
                Aprovação: {platform.approvalDays[0]}–{platform.approvalDays[1]} dias
              </div>
            </div>
            <div className="app-row__bonus">
              {program && program.courierBonus > 0 ? brl(program.courierBonus) : "—"}
              <small>bônus</small>
            </div>
          </div>
        ))}
        <div className="card-result__foot">
          <IconFlag />
          Checklist de documentos pronto pra cada app
        </div>
      </div>
    </div>
  );
}
