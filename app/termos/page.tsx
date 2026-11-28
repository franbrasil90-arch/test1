import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Topbar } from "@/components/ui";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Termos e condições de uso do site Corre Certo.",
};

const sections = [
  "Aceitação dos termos",
  "Definições",
  "O que é o Corre Certo",
  "Quem pode usar",
  "Natureza das informações",
  "Links de indicação e remuneração",
  "Cadastro nos aplicativos parceiros",
  "Obrigações do usuário",
  "Condutas proibidas",
  "Limitação de responsabilidade",
  "Propriedade intelectual",
  "Marcas de terceiros",
  "Privacidade e dados pessoais",
  "Comunicações",
  "Disponibilidade do site",
  "Alterações destes termos",
  "Disposições gerais",
  "Lei aplicável e foro",
  "Contato",
];

const id = (i: number) => `s${i + 1}`;

export default function Termos() {
  return (
    <>
      <section className="phero">
        <Topbar />
        <div className="wrap phero__body">
          <nav className="crumbs" aria-label="Você está em">
            <Link href="/">Início</Link> / <span>Termos de uso</span>
          </nav>
          <h1>Termos de uso</h1>
          <p>As regras pra usar o Corre Certo, em linguagem direta.</p>
        </div>
      </section>

      <article className="wrap article legal">
        <p className="meta">Versão 1.0 · Vigente a partir de [DATA DE PUBLICAÇÃO]</p>
        <div className="draft">
          Minuta para revisão jurídica. Os campos entre colchetes devem ser preenchidos com os dados da empresa antes
          da publicação.
        </div>

        <nav className="toc" aria-label="Índice">
          <strong>Índice</strong>
          <ol>
            {sections.map((s, i) => (
              <li key={s}>
                <a href={`#${id(i)}`}>{s}</a>
              </li>
            ))}
          </ol>
        </nav>

        <h2 id={id(0)}>1. Aceitação dos termos</h2>
        <p>
          Estes Termos de Uso (&quot;Termos&quot;) regulam o acesso e o uso do site Corre Certo, disponível em
          correcerto.com.br e em seus subdomínios (&quot;Site&quot;), mantido por [RAZÃO SOCIAL], inscrita no CNPJ sob o
          nº [CNPJ], com sede em [ENDEREÇO COMPLETO] (&quot;Corre Certo&quot;, &quot;nós&quot;).
        </p>
        <p>
          Ao acessar ou usar o Site, você declara que leu, entendeu e concorda com estes Termos e com a nossa{" "}
          <Link href="/privacidade">Política de Privacidade</Link>. Se não concordar, não use o Site.
        </p>

        <h2 id={id(1)}>2. Definições</h2>
        <ul>
          <li>
            <b>Usuário:</b> qualquer pessoa que acesse ou use o Site.
          </li>
          <li>
            <b>Aplicativos Parceiros ou Plataformas:</b> aplicativos e empresas de entrega de terceiros citados no Site,
            como plataformas de delivery de comida, pacotes e fretes.
          </li>
          <li>
            <b>Teste:</b> o questionário do Site que gera uma recomendação de aplicativos com base nas respostas do
            Usuário.
          </li>
          <li>
            <b>Link de Indicação:</b> link ou código fornecido por uma Plataforma ou por um entregador cadastrado que
            identifica a origem de um novo cadastro.
          </li>
        </ul>

        <h2 id={id(2)}>3. O que é o Corre Certo</h2>
        <p>
          O Corre Certo é um serviço gratuito e independente de informação e orientação para pessoas que querem
          trabalhar com entregas por aplicativo. O Site reúne informações sobre requisitos, prazos de aprovação e
          campanhas de bônus das Plataformas e recomenda aplicativos de acordo com o perfil informado no Teste.
        </p>
        <p>
          O Corre Certo <b>não é</b> uma Plataforma de entregas, não intermedeia pedidos, não contrata entregadores,
          não paga ganhos ou bônus e não tem qualquer vínculo societário, trabalhista ou de representação com as
          Plataformas.
        </p>

        <h2 id={id(3)}>4. Quem pode usar</h2>
        <p>
          O Site é destinado a pessoas com 18 anos ou mais, idade mínima exigida pelas Plataformas para o cadastro de
          entregadores. Ao usar o Site, você declara ter 18 anos ou mais e capacidade civil plena.
        </p>

        <h2 id={id(4)}>5. Natureza das informações</h2>
        <p>
          As informações exibidas no Site (bônus, requisitos, prazos de aprovação, veículos aceitos e demais
          condições) são definidas exclusivamente pelas Plataformas e podem mudar a qualquer momento, sem aviso.
          Atualizamos o conteúdo periodicamente e indicamos a data da última atualização, mas não garantimos que
          todas as informações estejam completas, atualizadas ou corretas no momento da consulta.
        </p>
        <p>
          A recomendação do Teste é uma sugestão baseada em critérios gerais e nas respostas fornecidas. Ela não
          constitui promessa ou garantia de aprovação de cadastro, de recebimento de bônus, de volume de pedidos ou de
          ganhos. Antes de tomar qualquer decisão, confirme as condições diretamente na Plataforma.
        </p>

        <h2 id={id(5)}>6. Links de indicação e remuneração</h2>
        <p>
          Em atenção ao dever de informação clara previsto no Código de Defesa do Consumidor (Lei nº 8.078/1990), você
          deve saber que alguns links do Site são Links de Indicação. Quando você se cadastra em uma Plataforma por
          meio deles e cumpre as condições da campanha, o Corre Certo ou entregadores parceiros podem receber uma
          comissão ou bônus de indicação pago pela Plataforma.
        </p>
        <ul>
          <li>Você não paga nada por isso, e o valor não é descontado dos seus ganhos.</li>
          <li>O uso do Link de Indicação não altera as condições oferecidas a você pela Plataforma.</li>
          <li>
            A existência de comissão não determina sozinha a recomendação: o Teste considera o seu perfil e também
            pode recomendar aplicativos sem qualquer remuneração para o Corre Certo.
          </li>
        </ul>

        <h2 id={id(6)}>7. Cadastro nos aplicativos parceiros</h2>
        <p>
          O cadastro em cada Plataforma é feito diretamente no site ou aplicativo dela, de acordo com os termos de
          uso e a política de privacidade da própria Plataforma, que você deve ler e aceitar por conta própria. A
          aprovação, a suspensão ou o bloqueio de contas, o pagamento de ganhos e bônus e o atendimento ao entregador
          são de responsabilidade exclusiva de cada Plataforma.
        </p>
        <p>
          O Corre Certo nunca pede senhas, fotos ou números de documentos pessoais (como CNH, CPF ou RG), dados
          bancários ou qualquer pagamento. Desconfie de quem pedir essas informações em nosso nome.
        </p>

        <h2 id={id(7)}>8. Obrigações do usuário</h2>
        <ul>
          <li>Fornecer informações verdadeiras no Teste e em qualquer contato com o Corre Certo.</li>
          <li>Usar o Site de forma lícita, de acordo com estes Termos e com a legislação brasileira.</li>
          <li>Cumprir os termos de uso e as regras de cada Plataforma em que se cadastrar.</li>
          <li>Observar a legislação de trânsito e as normas de segurança aplicáveis à atividade de entrega.</li>
        </ul>

        <h2 id={id(8)}>9. Condutas proibidas</h2>
        <p>É proibido:</p>
        <ul>
          <li>usar robôs, scripts ou meios automatizados para extrair dados do Site em volume (scraping);</li>
          <li>tentar acessar áreas restritas, sistemas ou dados de outros usuários;</li>
          <li>gerar cliques ou cadastros artificiais ou fraudulentos por meio dos Links de Indicação;</li>
          <li>copiar, reproduzir ou explorar comercialmente o conteúdo do Site sem autorização;</li>
          <li>usar o Site para enviar spam, vírus ou qualquer conteúdo ilícito.</li>
        </ul>

        <h2 id={id(9)}>10. Limitação de responsabilidade</h2>
        <p>Na máxima extensão permitida pela legislação aplicável, o Corre Certo não se responsabiliza por:</p>
        <ul>
          <li>decisões, atos ou omissões das Plataformas, incluindo alteração ou cancelamento de bônus e campanhas;</li>
          <li>recusa, demora, suspensão ou bloqueio de cadastro ou de conta em qualquer Plataforma;</li>
          <li>ganhos, perdas, custos ou despesas decorrentes da atividade de entrega;</li>
          <li>indisponibilidades temporárias do Site causadas por manutenção, falhas de terceiros ou força maior.</li>
        </ul>
        <p>
          Nada nestes Termos exclui ou limita direitos que não possam ser afastados por lei, incluindo os direitos
          garantidos pelo Código de Defesa do Consumidor.
        </p>

        <h2 id={id(10)}>11. Propriedade intelectual</h2>
        <p>
          A marca Corre Certo, o logotipo, o layout, os textos, as fotografias, as ilustrações, o código e demais
          conteúdos do Site pertencem ao Corre Certo ou a seus licenciantes e são protegidos pela Lei de Direitos
          Autorais (Lei nº 9.610/1998) e pela Lei de Propriedade Industrial (Lei nº 9.279/1996). É permitido
          compartilhar links para as páginas do Site. Qualquer outro uso depende de autorização prévia por escrito.
        </p>

        <h2 id={id(11)}>12. Marcas de terceiros</h2>
        <p>
          Os nomes, marcas e cores das Plataformas citadas pertencem aos seus respectivos titulares e são usados
          apenas para identificar os serviços sobre os quais o Site informa. Essa menção não indica patrocínio,
          parceria ou endosso, salvo quando expressamente informado.
        </p>

        <h2 id={id(12)}>13. Privacidade e dados pessoais</h2>
        <p>
          O tratamento de dados pessoais no Site segue a Lei Geral de Proteção de Dados Pessoais (Lei nº
          13.709/2018) e está descrito na nossa <Link href="/privacidade">Política de Privacidade</Link>, que faz
          parte destes Termos.
        </p>

        <h2 id={id(13)}>14. Comunicações</h2>
        <p>
          Caso você opte por receber comunicações do Corre Certo (por exemplo, por WhatsApp ou e-mail), isso
          dependerá do seu consentimento expresso, e você poderá cancelar a qualquer momento pelo próprio canal ou
          pelo e-mail de contato.
        </p>

        <h2 id={id(14)}>15. Disponibilidade do site</h2>
        <p>
          Podemos alterar, suspender ou encerrar funcionalidades do Site a qualquer momento, inclusive para
          manutenção ou atualização, sem que isso gere direito a indenização.
        </p>

        <h2 id={id(15)}>16. Alterações destes termos</h2>
        <p>
          Podemos atualizar estes Termos para refletir mudanças no Site ou na legislação. A versão vigente estará
          sempre nesta página, com a data de atualização. Alterações relevantes serão destacadas no Site. O uso
          contínuo após a atualização indica concordância com a nova versão.
        </p>

        <h2 id={id(16)}>17. Disposições gerais</h2>
        <ul>
          <li>Se alguma cláusula for considerada inválida, as demais continuam válidas.</li>
          <li>A tolerância com o descumprimento de qualquer cláusula não significa renúncia ao direito.</li>
          <li>Estes Termos não criam relação de sociedade, emprego, representação ou agência entre as partes.</li>
        </ul>

        <h2 id={id(17)}>18. Lei aplicável e foro</h2>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil, incluindo o Marco Civil da Internet
          (Lei nº 12.965/2014). Para usuários consumidores, fica eleito o foro do domicílio do usuário, nos termos do
          art. 101, inciso I, do Código de Defesa do Consumidor. Nos demais casos, fica eleito o foro da comarca de
          [CIDADE/UF].
        </p>

        <h2 id={id(18)}>19. Contato</h2>
        <p>
          Dúvidas, reclamações ou solicitações sobre estes Termos: <b>contato@correcerto.com.br</b>. Respondemos em
          até 5 dias úteis.
        </p>
      </article>
      <Footer />
    </>
  );
}
