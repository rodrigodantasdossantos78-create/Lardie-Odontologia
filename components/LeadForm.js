"use client";

import { useState } from "react";

export default function LeadForm() {
  const [nome, setNome] = useState("");
  const [procura, setProcura] = useState("uma avaliação");

  function enviar(event) {
    event.preventDefault();
    const texto = `Olá! Meu nome é ${nome.trim() || "…"}. Gostaria de agendar ${procura} na Lardie Odontologia. 😊`;
    window.open(
      `https://wa.me/5511958432800?text=${encodeURIComponent(texto)}`,
      "_blank",
      "noopener"
    );
  }

  return (
    <form className="lead-form" onSubmit={enviar}>
      <label className="sr-only" htmlFor="lead-nome">
        Seu nome
      </label>
      <input
        id="lead-nome"
        type="text"
        placeholder="Seu nome"
        autoComplete="name"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <label className="sr-only" htmlFor="lead-procura">
        O que você procura
      </label>
      <div className="lead-select">
        <select
          id="lead-procura"
          value={procura}
          onChange={(e) => setProcura(e.target.value)}
        >
          <option value="uma avaliação">Avaliação</option>
          <option value="uma limpeza">Limpeza</option>
          <option value="um clareamento">Clareamento</option>
          <option value="um implante">Implante</option>
          <option value="um aparelho">Aparelho</option>
          <option value="tratamento de canal">Canal</option>
          <option value="uma prótese">Prótese</option>
        </select>
        <span className="lead-chevron" aria-hidden="true">▾</span>
      </div>
      <button type="submit">Agendar pelo WhatsApp ↗</button>
    </form>
  );
}
