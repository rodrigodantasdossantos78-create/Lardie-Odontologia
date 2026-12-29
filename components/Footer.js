import Ink from "./Ink";

export default function Footer({ variant = "home" }) {
  return (
    <footer className="site">
      <Ink />
      <div className="container footer-in">
        <span className="flogo">LARDIE ODONTOLOGIA</span>
        <span className="copy">
          © 2026 Lardie Odontologia. Todos os direitos reservados.
        </span>
        {variant !== "tecnologia" && (
          <a href="/politica-privacidade">Política de privacidade</a>
        )}
        {variant !== "privacidade" && (
          <a href="/tecnologia-lardie">Tecnologia Lardie</a>
        )}
      </div>
      <div className="footer-word" aria-hidden="true">LARDIE</div>
    </footer>
  );
}
