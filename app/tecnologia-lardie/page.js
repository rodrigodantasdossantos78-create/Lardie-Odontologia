import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Lardie Ponto | Tecnologia Lardie",
  description: "Lardie Ponto — iniciativa digital da Lardie para organização e gestão de jornada de trabalho.",
};

export default function Page() {
  return (
    <>
      <Header variant="tecnologia" />
<main>
  <section className="inner-hero">
    <div className="container">
      <p className="eyebrow">Uma iniciativa da Lardie</p>
      <h1>Lardie <em>Ponto</em></h1>
      <p className="lead">Uma iniciativa digital da Lardie voltada à organização e à gestão de jornada de trabalho — porque tecnologia também faz parte do cuidado.</p>
    </div>
  </section>
  <section className="section" style={{paddingTop: '0'}}>
    <div className="container">
      <div className="inner-card">
        <p className="eyebrow">Em desenvolvimento</p>
        <h2>Gestão de jornada com mais organização.</h2>
        <p>O Lardie Ponto está em desenvolvimento. Se você quer saber mais sobre a solução ou conversar com a nossa equipe, fale com a gente pelo WhatsApp.</p>
        <a className="btn" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Entrar em contato <span aria-hidden="true">↗</span></a>
      </div>
      <a className="back-link" href="/"><span aria-hidden="true">←</span> Voltar ao site</a>
    </div>
  </section>
</main>
      <Footer variant="tecnologia" />
    </>
  );
}
