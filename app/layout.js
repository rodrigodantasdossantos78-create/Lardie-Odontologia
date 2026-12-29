import "./globals.css";
import Reveal from "../components/Reveal";
import Floating from "../components/Floating";

export const metadata = {
  title: "Lardie Odontologia | Seu sorriso em boas mãos",
  description:
    "Lardie Odontologia — odontologia com atenção, excelência e acolhimento no Jardim Vila Carrão, São Paulo.",
  icons: { icon: "/assets/logo-lardie.jpg" },
  openGraph: {
    title: "Lardie Odontologia | Seu sorriso em boas mãos",
    description:
      "Odontologia com atenção, excelência e acolhimento no Jardim Vila Carrão, São Paulo. Agende sua avaliação pelo WhatsApp.",
    images: ["/assets/recepcao.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Reveal />
        <Floating />
      </body>
    </html>
  );
}
