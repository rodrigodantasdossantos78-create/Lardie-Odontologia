import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Política de Privacidade | Lardie Odontologia",
  description: "Política de privacidade da Lardie Odontologia.",
};

export default function Page() {
  return (
    <>
      <Header variant="privacidade" />
<main>
  <section className="section" style={{paddingTop: '72px'}}>
    <div className="container prose">
      <p className="eyebrow">Transparência</p>
      <h1 style={{fontSize: 'clamp(2.2rem,4.5vw,3.6rem)'}}>Política de Privacidade</h1>
      <p style={{marginTop: '24px'}}>Esta política descreve, de forma preliminar, como a Lardie Odontologia trata as informações compartilhadas por quem visita este site e entra em contato com a clínica.</p>

      <h2>Contato sobre privacidade</h2>
      <p>Para dúvidas sobre o tratamento dos seus dados pessoais, fale com a equipe da Lardie pelo WhatsApp <a href="https://wa.me/5511958432800" target="_blank" rel="noopener">(11) 95843-2800</a> ou pessoalmente na clínica: Rua Manuel Mourato, 54 — Jardim Vila Carrão, São Paulo – SP, CEP 08340-540.</p>

      <h2>Agendamentos pelo WhatsApp</h2>
      <p>Ao iniciar uma conversa pelo WhatsApp para agendar uma avaliação, você compartilha dados como nome, telefone e as informações que decidir enviar na mensagem. Esses dados são usados para responder ao seu contato, organizar o agendamento e dar continuidade ao atendimento. A conversa também está sujeita à política de privacidade do próprio WhatsApp.</p>

      <h2>Cookies e ferramentas de terceiros</h2>
      <p>Este site pode carregar conteúdo de terceiros, como o mapa incorporado do Google Maps e links para o Instagram e para o WhatsApp. Esses serviços podem utilizar cookies e coletar dados de navegação de acordo com as políticas próprias de cada plataforma.</p>

      <h2>Direitos dos titulares</h2>
      <p>Nos termos da Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você pode solicitar informações sobre o tratamento dos seus dados pessoais, bem como pedir a correção ou a exclusão de dados, entrando em contato com a clínica pelos canais indicados acima.</p>

      <p style={{marginTop: '40px'}}><a className="back-link" href="/"><span aria-hidden="true">←</span> Voltar ao site</a></p>
    </div>
  </section>
</main>
      <Footer variant="privacidade" />
    </>
  );
}
