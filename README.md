# Lardie Odontologia — site em Next.js

Recriação do site https://lardieodontologia.com.br/ como projeto **Next.js** (App Router), publicado na Vercel em https://lardie-odontologia.vercel.app

## Estrutura

- `app/page.js` — home: hero, diferenciais, sobre, 6 especialidades, equipe, chamada para agendamento, galeria do espaço com vídeo, contato, Lardie Ponto e mapa.
- `app/tecnologia-lardie/page.js` — página do Lardie Ponto.
- `app/politica-privacidade/page.js` — política de privacidade.
- `app/globals.css` — estilos do site.
- `components/` — cabeçalho (com menu mobile), rodapé e animação de entrada ao rolar.
- `public/assets/` — imagens e vídeo da clínica, servidos pelo próprio site.

Agendamentos pelo WhatsApp (11) 95843-2800, com mensagem pré-preenchida por especialidade. Instagram: [@lardieodontologia](https://www.instagram.com/lardieodontologia/).

## Rodar localmente

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000

## Publicação

O projeto está ligado à Vercel: todo push na branch `main` republica o site automaticamente.

## Pendências de conteúdo

- Perfis da equipe ainda são demonstrativos: substituir por foto, nome, CRO e especialidades confirmados de cada profissional.
- Política de privacidade preliminar: completar com razão social, CNPJ e canal de contato antes de tratar como definitiva.
