import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Como o Corre Certo coleta, usa e protege seus dados pessoais, de acordo com a LGPD.",
};

export default function Privacidade() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Privacidade</span>
          </nav>
          <h1>Privacidade</h1>
          <p>O que a gente coleta, por quê, e como você controla seus dados.</p>
        </div>
      </section>

      <article className="wrap article legal">
        <p className="meta">Versão 1.0 · Vigente a partir de [DATA DE PUBLICAÇÃO]</p>
        <div className="draft">
          Minuta para revisão jurídica. Os campos entre colchetes devem ser preenchidos antes da publicação.
        </div>

        <div className="panel" style={{ marginTop: 22 }}>
          <h3>Resumo em 30 segundos</h3>
          <ul className="checks checks--go">
            <li>Coletamos só as respostas do teste e dados de navegação.</li>
            <li>Nunca pedimos documentos, senhas ou dados bancários.</li>
            <li>Não vendemos seus dados.</li>
            <li>Você pode pedir acesso ou exclusão a qualquer momento.</li>
          </ul>
        </div>

        <h2>1. Quem é o controlador</h2>
        <p>
          [RAZÃO SOCIAL], CNPJ [CNPJ], com sede em [ENDEREÇO COMPLETO] (&quot;Corre Certo&quot;), é a controladora dos
          dados pessoais tratados no site correcerto.com.br, nos termos da Lei Geral de Proteção de Dados Pessoais
          (Lei nº 13.709/2018, &quot;LGPD&quot;).
        </p>

        <h2>2. Dados que coletamos</h2>
        <h3>Dados que você informa</h3>
        <ul>
          <li>Respostas do teste: cidade, tipo de veículo, categoria de CNH, horas por semana, apps que já usa e objetivo.</li>
          <li>Se você entrar em contato: nome, e-mail ou telefone e o conteúdo da mensagem.</li>
        </ul>
        <h3>Dados coletados automaticamente</h3>
        <ul>
          <li>Registros de acesso: endereço IP, data e hora, páginas acessadas e tipo de navegador e dispositivo.</li>
          <li>Origem da visita: parâmetros de campanha (UTM), como o anúncio ou site que trouxe você.</li>
          <li>Cliques nos botões de cadastro: qual app e cidade, e um identificador de sessão.</li>
        </ul>
        <h3>Dados que não coletamos</h3>
        <p>
          Não pedimos nem armazenamos fotos ou números de documentos (CNH, CPF, RG), senhas, dados bancários ou dados
          de cartão. O cadastro em cada aplicativo é feito diretamente no aplicativo.
        </p>

        <h2>3. Para que usamos e com qual base legal</h2>
        <ul>
          <li>
            <b>Gerar a recomendação do teste</b>, com base na execução do serviço solicitado por você (art. 7º, V, da
            LGPD).
          </li>
          <li>
            <b>Medir quais canais e páginas funcionam e melhorar o site</b>, com base no legítimo interesse (art. 7º,
            IX), sempre com dados mínimos e respeitando suas expectativas.
          </li>
          <li>
            <b>Registrar a origem dos cadastros feitos pelos nossos links</b> para receber comissões de indicação, com
            base no legítimo interesse.
          </li>
          <li>
            <b>Guardar registros de acesso por 6 meses</b>, para cumprir o art. 15 do Marco Civil da Internet (Lei nº
            12.965/2014), com base no cumprimento de obrigação legal (art. 7º, II).
          </li>
          <li>
            <b>Enviar comunicações</b> (por exemplo, por WhatsApp ou e-mail), somente com o seu consentimento (art. 7º,
            I), que pode ser retirado a qualquer momento.
          </li>
        </ul>

        <h2>4. Cookies</h2>
        <p>Usamos poucos cookies, todos com função clara:</p>
        <ul>
          <li><b>cc_sid</b>: identificador de sessão para registrar cliques de cadastro (90 dias).</li>
          <li><b>cc_utm</b>: guarda a origem da sua visita (30 dias).</li>
          <li>Cookies de medição e de anúncios de terceiros, somente se você aceitar no aviso de cookies.</li>
        </ul>
        <p>Você pode apagar ou bloquear cookies nas configurações do seu navegador.</p>

        <h2>5. Com quem compartilhamos</h2>
        <ul>
          <li>
            <b>Provedores que operam o site</b>, como hospedagem e ferramentas de medição, que tratam dados apenas
            conforme as nossas instruções (operadores).
          </li>
          <li>
            <b>Aplicativos de entrega:</b> quando você clica para se cadastrar, é levado ao site do aplicativo com um
            link ou código de indicação. Não enviamos suas respostas do teste ao aplicativo. A partir daí, vale a
            política de privacidade do aplicativo.
          </li>
          <li><b>Autoridades</b>, quando houver obrigação legal ou ordem judicial.</li>
        </ul>
        <p>Não vendemos nem alugamos dados pessoais.</p>

        <h2>6. Transferência internacional</h2>
        <p>
          Alguns provedores, como o serviço de hospedagem, podem armazenar dados em servidores fora do Brasil. Nesses
          casos, adotamos as salvaguardas previstas no art. 33 da LGPD, como cláusulas contratuais padrão.
        </p>

        <h2>7. Por quanto tempo guardamos</h2>
        <ul>
          <li>Registros de acesso: 6 meses, conforme o Marco Civil da Internet.</li>
          <li>Respostas do teste e eventos de clique: até 24 meses, para medição e conciliação de indicações.</li>
          <li>Mensagens de contato: pelo tempo necessário para atender você e por até 5 anos para defesa em processos.</li>
        </ul>
        <p>Após esses prazos, os dados são excluídos ou anonimizados.</p>

        <h2>8. Seus direitos</h2>
        <p>Nos termos do art. 18 da LGPD, você pode pedir a qualquer momento:</p>
        <ul>
          <li>confirmação de que tratamos seus dados e acesso a eles;</li>
          <li>correção de dados incompletos, inexatos ou desatualizados;</li>
          <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
          <li>portabilidade dos dados;</li>
          <li>informação sobre com quem compartilhamos seus dados;</li>
          <li>revogação do consentimento e eliminação dos dados tratados com base nele;</li>
          <li>oposição a tratamentos baseados em legítimo interesse.</li>
        </ul>
        <p>
          Para exercer seus direitos, escreva para <b>privacidade@correcerto.com.br</b>. Respondemos em até 15 dias.
          Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
        </p>

        <h2>9. Segurança</h2>
        <p>
          Usamos conexão criptografada (HTTPS), controle de acesso aos dados e coletamos o mínimo necessário. Nenhum
          sistema é totalmente imune a incidentes; se algum incidente relevante acontecer, avisaremos você e a ANPD
          conforme a lei.
        </p>

        <h2>10. Menores de idade</h2>
        <p>O site é destinado a maiores de 18 anos. Não coletamos intencionalmente dados de crianças ou adolescentes.</p>

        <h2>11. Encarregado (DPO)</h2>
        <p>
          Encarregado pelo tratamento de dados pessoais: [NOME DO ENCARREGADO], e-mail <b>privacidade@correcerto.com.br</b>.
        </p>

        <h2>12. Alterações</h2>
        <p>
          Esta política pode ser atualizada. A versão vigente fica sempre nesta página, com a data de atualização.
          Leia também os nossos <Link href="/termos">Termos de uso</Link>.
        </p>
      </article>
      <Footer />
    </>
  );
}
