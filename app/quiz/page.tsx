import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Quiz } from "@/components/Quiz";

export const metadata: Metadata = {
  title: "Descubra seus apps",
  description: "6 perguntas rápidas pra descobrir quais apps de entrega combinam com você.",
};

export default function QuizPage() {
  return (
    <main className="quiz-page">
      <Header />
      <Quiz />
    </main>
  );
}
