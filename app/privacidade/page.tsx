import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function Privacidade() {
  return (
    <>
      <Header tone="paper" />
      <main className="wrap prose">
        <h1>Política de privacidade</h1>
        <p><em>Rascunho para revisão jurídica antes do lançamento.</em></p>
        <h2>O que coletamos</h2>
        <p>As respostas do teste (cidade, veículo, categoria de CNH, horas por semana, apps que você já usa e seu objetivo), dados de navegação e a origem da sua visita (por exemplo, o anúncio que você clicou).</p>
        <h2>O que não coletamos</h2>
        <p>Nunca pedimos nem guardamos fotos ou números de documentos (CNH, CPF, RG), senhas ou dados bancários. O cadastro em cada app é feito diretamente no app.</p>
        <h2>Para que usamos</h2>
        <p>Para recomendar apps de entrega, medir quais canais funcionam e melhorar o serviço. Quando você se cadastra por um link nosso, o app pode nos informar que o cadastro aconteceu.</p>
        <h2>Seus direitos (LGPD)</h2>
        <p>Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail privacidade@correcerto.com.br.</p>
      </main>
      <Footer />
    </>
  );
}
