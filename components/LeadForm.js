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
      <fieldset className="lead-opts">
        <legend>O que você procura?</legend>
        <div className="lead-chips">
          {[
            ["uma avaliação", "Avaliação"],
            ["uma limpeza", "Limpeza"],
            ["um clareamento", "Clareamento"],
            ["um implante", "Implante"],
            ["um aparelho", "Aparelho"],
            ["tratamento de canal", "Canal"],
            ["uma prótese", "Prótese"],
          ].map(([valor, rotulo]) => (
            <button
              key={valor}
              type="button"
              className={procura === valor ? "lead-chip is-on" : "lead-chip"}
              aria-pressed={procura === valor}
              onClick={() => setProcura(valor)}
            >
              {rotulo}
            </button>
          ))}
        </div>
      </fieldset>
      <button type="submit">Agendar pelo WhatsApp ↗</button>
    </form>
  );
}
