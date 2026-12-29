import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Page() {
  return (
    <>
      <Header variant="home" />
<main id="conteudo">
  
  <section className="hero" id="inicio">
    <div className="container hero-in">
      <div>
        <p className="eyebrow">Cuidado que transforma sorrisos</p>
        <h1>Seu sorriso merece <em>cuidado</em> em cada detalhe.</h1>
        <p className="lead">Odontologia com atenção, excelência e acolhimento para você sorrir com confiança.</p>
        <div className="hero-actions">
          <a className="btn" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agende sua avaliação <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#especialidades">Conheça nossos cuidados <span aria-hidden="true">↓</span></a>
        </div>
        <p className="hero-place"><span className="star" aria-hidden="true">✦</span> Jardim Vila Carrão · São Paulo</p>
      </div>
      <div className="hero-visual" aria-hidden="false">
        <div className="circle rose" aria-hidden="true"></div>
        <div className="circle mintc" aria-hidden="true"></div>
        <figure className="hero-card" style={{margin: '0 auto'}}>
          <img src="/assets/logo-lardie.jpg" alt="Lardie Odontologia" />
          <figcaption>Excelência e cuidado<br /><strong>em cada sorriso.</strong></figcaption>
        </figure>
      </div>
    </div>
    <p className="hero-foot">ODONTOLOGIA • ESTÉTICA • BEM-ESTAR</p>
  </section>

  
  <section className="strip" aria-label="Diferenciais">
    <div className="container strip-in">
      <div className="item"><strong>Atendimento humanizado</strong><span>Você no centro de cada cuidado</span></div>
      <div className="item"><strong>Odontologia integrada</strong><span>Cuidados para diferentes necessidades</span></div>
      <div className="item"><strong>Agendamento simples</strong><span>Fale com nossa equipe pelo WhatsApp</span></div>
    </div>
  </section>

  
  <section className="section" id="sobre">
    <div className="container">
      <p className="eyebrow reveal">Sobre a Lardie</p>
      <div className="about-grid">
        <h2 className="reveal">Mais do que cuidar de dentes, <em>cuidamos de pessoas.</em></h2>
        <div className="reveal">
          <p>A Lardie Odontologia acredita que cada sorriso tem uma história. Nosso propósito é oferecer atendimento odontológico com atenção, respeito e cuidado em todas as etapas.</p>
          <p>Estamos no Jardim Vila Carrão, em São Paulo, prontos para receber você e conversar sobre o melhor caminho para a sua saúde bucal.</p>
          <a className="text-link" href="https://www.instagram.com/lardieodontologia/" target="_blank" rel="noopener">Acompanhe a Lardie no Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>

  
  <section className="section specs" id="especialidades">
    <div className="container">
      <div className="specs-head reveal">
        <p className="eyebrow">Nossos cuidados</p>
        <h2>Especialidades <em>odontológicas.</em></h2>
        <p>Conheça algumas áreas da odontologia. Nossa equipe pode orientar você sobre os tratamentos disponíveis e a indicação adequada após avaliação.</p>
      </div>
      <div className="spec-list">
        <article className="spec reveal">
          <div className="spec-photo"><img src="/assets/atendimento.jpg" alt="Ambiente de atendimento odontológico da Lardie" loading="lazy" /><span className="spec-tag">Atendimento Lardie</span></div>
          <div className="spec-text">
            <p className="spec-num">01 / Cuidado integral</p>
            <h3>Clínica geral</h3>
            <p>Acompanhamento da saúde bucal, avaliações e cuidados essenciais para manter dentes e gengivas saudáveis.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20cl%C3%ADnica%20geral%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="spec flip reveal">
          <div className="spec-photo"><img src="/assets/identidade-clinica.jpg" alt="Detalhe do ambiente da clínica Lardie" loading="lazy" /><span className="spec-tag">Estrutura da clínica</span></div>
          <div className="spec-text">
            <p className="spec-num">02 / Alinhamento</p>
            <h3>Ortodontia</h3>
            <p>Avaliação do posicionamento dos dentes e da mordida, com planejamento individualizado para cada sorriso.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20ortodontia%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="spec reveal">
          <div className="spec-photo"><img src="/assets/ambiente-detalhe.jpg" alt="Detalhe do espaço de atendimento da Lardie" loading="lazy" /><span className="spec-tag">Nosso espaço</span></div>
          <div className="spec-text">
            <p className="spec-num">03 / Reabilitação</p>
            <h3>Implantes dentários</h3>
            <p>Avaliação para reposição de dentes ausentes e recuperação da função mastigatória e da harmonia do sorriso.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20implantes%20dent%C3%A1rios%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="spec flip reveal">
          <div className="spec-photo"><img src="/assets/recepcao.jpg" alt="Recepção da Lardie Odontologia" loading="lazy" /><span className="spec-tag">Recepção Lardie</span></div>
          <div className="spec-text">
            <p className="spec-num">04 / Estética</p>
            <h3>Estética odontológica</h3>
            <p>Cuidados voltados à aparência do sorriso, sempre com planejamento e respeito às necessidades individuais.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20est%C3%A9tica%20odontol%C3%B3gica%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="spec reveal">
          <div className="spec-photo"><img src="/assets/equipe.jpg" alt="Equipe da Lardie Odontologia" loading="lazy" /><span className="spec-tag">Equipe Lardie</span></div>
          <div className="spec-text">
            <p className="spec-num">05 / Reabilitação</p>
            <h3>Próteses dentárias</h3>
            <p>Alternativas para reabilitar dentes e devolver conforto, função e confiança ao sorrir. A indicação depende de avaliação.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20pr%C3%B3teses%20dent%C3%A1rias%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <article className="spec flip reveal">
          <div className="spec-photo"><img src="/assets/atendimento.jpg" alt="Profissional em ambiente clínico" loading="lazy" /><span className="spec-tag">Cuidado profissional</span></div>
          <div className="spec-text">
            <p className="spec-num">06 / Saúde bucal</p>
            <h3>Endodontia (tratamento de canal)</h3>
            <p>Tratamento da parte interna do dente, indicado para cuidar de alterações na polpa dentária e preservar o dente quando possível.</p>
            <a className="pill" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20de%20endodontia%20(tratamento%20de%20canal)%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar avaliação <span aria-hidden="true">↗</span></a>
          </div>
        </article>
      </div>
      <p className="note">As fotografias desta seção mostram ambientes e registros da clínica.</p>
    </div>
  </section>

  
  <section className="section" id="equipe">
    <div className="container">
      <div className="team-head reveal">
        <p className="eyebrow">Quem cuida de você</p>
        <h2>Conheça nossa <em>equipe de dentistas.</em></h2>
        <p>Profissionais preparados para acolher você.</p>
      </div>
      <div className="team-grid">
        <article className="member reveal">
          <div className="member-photo"><span className="plus" aria-hidden="true">+</span><span>Adicionar foto</span></div>
          <div className="member-body"><h3>Nome do profissional</h3><p>CRO-UF: inserir registro</p><p>Especialidade(s) confirmada(s)</p>
          <a className="text-link" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar consulta <span aria-hidden="true">↗</span></a></div>
        </article>
        <article className="member reveal">
          <div className="member-photo"><span className="plus" aria-hidden="true">+</span><span>Adicionar foto</span></div>
          <div className="member-body"><h3>Nome do profissional</h3><p>CRO-UF: inserir registro</p><p>Especialidade(s) confirmada(s)</p>
          <a className="text-link" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar consulta <span aria-hidden="true">↗</span></a></div>
        </article>
        <article className="member reveal">
          <div className="member-photo"><span className="plus" aria-hidden="true">+</span><span>Adicionar foto</span></div>
          <div className="member-body"><h3>Nome do profissional</h3><p>CRO-UF: inserir registro</p><p>Especialidade(s) confirmada(s)</p>
          <a className="text-link" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar consulta <span aria-hidden="true">↗</span></a></div>
        </article>
        <article className="member reveal">
          <div className="member-photo"><span className="plus" aria-hidden="true">+</span><span>Adicionar foto</span></div>
          <div className="member-body"><h3>Nome do profissional</h3><p>CRO-UF: inserir registro</p><p>Especialidade(s) confirmada(s)</p>
          <a className="text-link" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar consulta <span aria-hidden="true">↗</span></a></div>
        </article>
      </div>
    </div>
  </section>

  
  <section className="section faq" id="perguntas">
    <div className="container faq-in">
      <div className="faq-head reveal">
        <p className="eyebrow">Perguntas frequentes</p>
        <h2>Dúvidas <em>comuns</em></h2>
        <p>Não achou sua pergunta? Chama a gente no WhatsApp que respondemos rapidinho.</p>
        <a className="btn" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20Lardie%20Odontologia." target="_blank" rel="noopener">Perguntar no WhatsApp</a>
      </div>
      <div className="accordion reveal">
        <details open>
          <summary>Como agendo uma avaliação?<span className="acc-btn" aria-hidden="true"></span></summary>
          <p>Pelo WhatsApp (11) 95843-2800. É só tocar em qualquer botão de agendamento do site que a conversa já abre com a mensagem pronta.</p>
        </details>
        <details>
          <summary>Onde fica a clínica?<span className="acc-btn" aria-hidden="true"></span></summary>
          <p>Na Rua Manuel Mourato, 54 — Jardim Vila Carrão, São Paulo – SP. No fim da página tem o mapa com o caminho.</p>
        </details>
        <details>
          <summary>Quais especialidades vocês atendem?<span className="acc-btn" aria-hidden="true"></span></summary>
          <p>Clínica geral, ortodontia, implantes, estética, próteses e endodontia — tudo no mesmo lugar, com plano de tratamento integrado.</p>
        </details>
        <details>
          <summary>Posso tirar dúvidas antes de agendar?<span className="acc-btn" aria-hidden="true"></span></summary>
          <p>Pode. Manda sua dúvida no WhatsApp ou pelo Instagram @lardieodontologia que a equipe responde.</p>
        </details>
      </div>
    </div>
  </section>

  <section className="cta">
    <div className="container reveal">
      <p className="eyebrow">Vamos conversar?</p>
      <h2>Seu próximo sorriso <em style={{color: 'var(--mint-2)'}}>começa com uma conversa.</em></h2>
      <p>Entre em contato com a equipe Lardie e consulte os horários disponíveis.</p>
      <a className="btn btn-white" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
    </div>
  </section>

  
  <section className="section" id="espaco">
    <div className="container">
      <div className="space-head reveal">
        <p className="eyebrow">Nosso espaço</p>
        <h2>Um ambiente pensado <em>para acolher você.</em></h2>
        <p>Conheça um pouco da Lardie Odontologia por meio de registros da nossa clínica e equipe.</p>
      </div>
      <div className="gallery reveal">
        <figure className="gal-main" style={{margin: '0'}}>
          <img src="/assets/recepcao.jpg" alt="Recepção da Lardie Odontologia" loading="lazy" />
          <figcaption className="gal-cap">Recepção</figcaption>
        </figure>
        <div className="gal-grid">
          <figure className="gal-item" style={{margin: '0'}}><img src="/assets/identidade-clinica.jpg" alt="Nosso espaço" loading="lazy" /><figcaption className="gal-cap">Nosso espaço</figcaption></figure>
          <figure className="gal-item" style={{margin: '0'}}><img src="/assets/ambiente-detalhe.jpg" alt="Cuidado em cada detalhe" loading="lazy" /><figcaption className="gal-cap">Cuidado em cada detalhe</figcaption></figure>
          <figure className="gal-item" style={{margin: '0'}}><img src="/assets/equipe.jpg" alt="Nossa equipe" loading="lazy" /><figcaption className="gal-cap">Nossa equipe</figcaption></figure>
          <figure className="gal-item" style={{margin: '0'}}><img src="/assets/atendimento.jpg" alt="Atendimento odontológico" loading="lazy" /><figcaption className="gal-cap">Atendimento odontológico</figcaption></figure>
        </div>
      </div>
      <div className="video-wrap reveal">
        <video controls preload="metadata" poster="/assets/recepcao.jpg" aria-label="Vídeo de apresentação da clínica Lardie">
          <source src="/assets/video-clinica.mp4" type="video/mp4" />
          Seu navegador não suporta a reprodução de vídeo.
        </video>
        <div className="video-cap"><strong>Conheça a Lardie</strong><span>Imagens fornecidas pela clínica.</span></div>
      </div>
    </div>
  </section>

  
  <section className="section contact" id="contato">
    <div className="container">
      <div className="contact-head reveal">
        <p className="eyebrow">Fale com a gente</p>
        <h2>Estamos aqui <em>para receber você.</em></h2>
        <p>Entre em contato para tirar dúvidas ou consultar um horário.</p>
      </div>
      <div className="contact-grid">
        <article className="contact-card reveal">
          <div className="icon-circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg></div>
          <p className="lbl">Endereço</p>
          <p className="big">Rua Manuel Mourato, 54</p>
          <p className="sub">Jardim Vila Carrão · São Paulo – SP<br />CEP 08340-540</p>
          <a className="text-link" href="https://www.google.com/maps/dir/?api=1&destination=Lardie+Odontologia+Rua+Manuel+Mourato+54+Jardim+Vila+Carr%C3%A3o+S%C3%A3o+Paulo+SP+08340-540" target="_blank" rel="noopener">Ver rota no mapa <span aria-hidden="true">↗</span></a>
        </article>
        <article className="contact-card reveal">
          <div className="icon-circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg></div>
          <p className="lbl">Telefone / WhatsApp</p>
          <p className="big">(11) 95843-2800</p>
          <p className="sub">Agendamentos e dúvidas</p>
          <a className="text-link" href="https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A" target="_blank" rel="noopener">Enviar mensagem <span aria-hidden="true">↗</span></a>
        </article>
        <article className="contact-card reveal">
          <div className="icon-circle"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg></div>
          <p className="lbl">Instagram</p>
          <p className="big">@lardieodontologia</p>
          <p className="sub">Acompanhe a Lardie</p>
          <a className="text-link" href="https://www.instagram.com/lardieodontologia/" target="_blank" rel="noopener">Acompanhar perfil <span aria-hidden="true">↗</span></a>
        </article>
      </div>
    </div>
  </section>

  
  <section className="section">
    <div className="container">
      <div className="ponto-card reveal">
        <span className="big-l" aria-hidden="true">L</span>
        <div className="ponto-in">
          <p className="eyebrow">Uma iniciativa da Lardie</p>
          <h2>Tecnologia também faz parte do cuidado.</h2>
          <p>Conheça o Lardie Ponto, uma solução digital da Lardie para organização e gestão de jornada de trabalho.</p>
          <a className="btn" href="/tecnologia-lardie">Conhecer Lardie Ponto <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>

  
  <section className="section" style={{paddingTop: '0'}}>
    <div className="container">
      <div className="map-head reveal">
        <p className="eyebrow">Onde estamos</p>
        <h2>Encontre a Lardie <em>no mapa.</em></h2>
        <p>Rua Manuel Mourato, 54 — Jardim Vila Carrão, São Paulo – SP, CEP 08340-540</p>
      </div>
      <iframe className="map-frame reveal" title="Mapa — Lardie Odontologia, Rua Manuel Mourato, 54, São Paulo" src="https://www.google.com/maps?q=Lardie+Odontologia+Rua+Manuel+Mourato+54+S%C3%A3o+Paulo&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe>
      <div className="map-links">
        <a className="text-link" href="https://www.google.com/maps/dir/?api=1&destination=Lardie+Odontologia+Rua+Manuel+Mourato+54+Jardim+Vila+Carr%C3%A3o+S%C3%A3o+Paulo+SP+08340-540" target="_blank" rel="noopener">Como chegar pelo Google Maps <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Lardie+Odontologia+Rua+Manuel+Mourato+54+S%C3%A3o+Paulo+SP" target="_blank" rel="noopener">Ver perfil e avaliações <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>
</main>
      <Footer variant="home" />
    </>
  );
}
