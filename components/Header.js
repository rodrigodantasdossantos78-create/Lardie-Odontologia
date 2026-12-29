"use client";

import { useState } from "react";

const WHATSAPP =
  "https://wa.me/5511958432800?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o%20na%20Lardie%20Odontologia.%20%F0%9F%98%8A";

export default function Header({ variant = "home" }) {
  const [open, setOpen] = useState(false);

  if (variant !== "home") {
    return (
      <header className="site">
        <div className="container header-in">
          <a className="brand" href="/" aria-label="Voltar ao site da Lardie Odontologia">
            <img src="/assets/logo-lardie.jpg" alt="Logo da Lardie Odontologia" />
            <span className="spark" aria-hidden="true">✦</span>
          <span className="bname">
              <strong>LARDIE</strong>
              <span>ODONTOLOGIA</span>
            </span>
          </a>
          <a className="back-link" href="/">
            <span aria-hidden="true">←</span> Voltar ao site
          </a>
          {variant === "tecnologia" && (
            <a
              className="btn header-cta"
              style={{ display: "inline-flex" }}
              href={WHATSAPP}
              target="_blank"
              rel="noopener"
            >
              Fale conosco
            </a>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="site">
      <div className="container header-in">
        <a className="brand" href="/" aria-label="Lardie Odontologia — início">
          <img src="/assets/logo-lardie.jpg" alt="Logo da Lardie Odontologia" />
          <span className="spark" aria-hidden="true">✦</span>
          <span className="bname">
            <strong>LARDIE</strong>
            <span>ODONTOLOGIA</span>
          </span>
        </a>
        <nav
          className={open ? "main open" : "main"}
          id="menu"
          aria-label="Navegação principal"
          onClick={(e) => {
            if (e.target.tagName === "A") setOpen(false);
          }}
        >
          <a href="#sobre">A clínica</a>
          <a href="#especialidades">Especialidades</a>
          <a href="#equipe">Nossa equipe</a>
          <a href="#espaco">Nosso espaço</a>
          <a href="#contato">Contato</a>
        </nav>
        <a
          className="btn header-cta"
          href={WHATSAPP}
          target="_blank"
          rel="noopener"
        >
          Agendar avaliação
        </a>
        <button
          className="burger"
          id="burger"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
