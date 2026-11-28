import { SAMPLE_DATA } from "@/data/catalog.ts";

/** Visible while the catalog still holds sample figures. */
export function SampleBadge() {
  if (!SAMPLE_DATA) return null;
  return (
    <span className="sample-badge" title="Valores ilustrativos até a validação do inventário de bônus">
      Dados de exemplo
    </span>
  );
}
