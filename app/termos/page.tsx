import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = { title: "Termos de uso" };

export default function Termos() {
  return (
    <>
      <Header tone="paper" />
      <main className="wrap prose">
        <h1>Termos de uso</h1>
        <p><em>Rascunho para revisão jurídica antes do lançamento.</em></p>
        <h2>O serviço</h2>
        <p>O Corre Certo é um serviço gratuito e independente que mostra informações sobre apps de entrega e recomenda quais podem combinar com o seu perfil.</p>
        <h2>Informações dos apps</h2>
        <p>Bônus, requisitos e prazos são definidos por cada app e podem mudar sem aviso. Fazemos o possível para manter tudo atualizado, mas confirme sempre no app antes de começar. Não garantimos aprovação, ganhos nem bônus.</p>
        <h2>Links de indicação</h2>
        <p>Alguns links são de indicação: o app pode nos pagar uma comissão quando você se cadastra e começa a entregar. Isso não muda nada no que você recebe.</p>
        <h2>Sem vínculo</h2>
        <p>Não temos vínculo com nenhum dos aplicativos citados. As marcas pertencem aos seus respectivos donos.</p>
      </main>
      <Footer />
    </>
  );
}
