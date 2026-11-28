import type { Metadata } from "next";
import { Quiz } from "@/components/Quiz";
import { Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Teste: descubra seus apps de entrega",
  description: "6 perguntas rápidas pra descobrir quais apps de entrega combinam com você na sua cidade.",
};

export default function TestePage() {
  return (
    <main className="quiz-page">
      <Topbar cta={false} />
      <Quiz />
    </main>
  );
}
