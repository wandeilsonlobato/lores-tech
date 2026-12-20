# LORES — site institucional

Site institucional da LORES (Tecnologia • Sistemas • Criação). Vite + JavaScript puro, GSAP (ScrollTrigger e SplitText) e CSS 3D.

## Rodar

```bash
npm install
npm run dev       # http://localhost:5210
npm run build     # gera /dist (estático, pronto para Vercel, Netlify etc.)
npm run preview   # serve o /dist em http://localhost:5211
```

## Estrutura

```
index.html              página única com todas as seções (HTML semântico, SEO, Open Graph)
privacidade.html        política de privacidade
src/config.js           ← WhatsApp, e-mail, redes sociais
src/data/team.js        ← fundadores (Sobre nós): cargo, bio, foto, LinkedIn
src/data/projects.js    ← portfólio (só projetos reais, com autorização)
src/main.js             entrada: monta conteúdo e carrega animações sob demanda
src/modules/
  header.js             cabeçalho, progresso, seção atual, menu móvel acessível
  mark3d.js             símbolo LORES extrudado em CSS 3D
  motion.js             todas as animações GSAP (carregado só se houver movimento)
  projects.js, mockups.js  renderização do portfólio e ilustrações vetoriais
  contact.js            liga os botões de contato ao WhatsApp/e-mail
  footer.js             contatos e redes vindos da configuração
src/styles/             base (tokens), components, sections, legal
public/                 favicon.svg, og-image.png, robots.txt
```

## Contato (WhatsApp)

O site não tem formulário: o contato é direto pelo WhatsApp. Basta preencher o número em `src/config.js`:

```js
contact: {
  whatsapp: '5598999999999',           // DDI + DDD + número, só dígitos
  whatsappMessage: 'Olá, LORES! Quero conversar sobre um projeto.',
  email: '',                           // opcional
}
```

Com o número preenchido, os botões "Orçamento", "Vamos conversar", "Solicitar orçamento", "Iniciar um projeto"
e "Conversar no WhatsApp" abrem a conversa com a mensagem já escrita, e o rodapé mostra o link.
Sem número, esses botões levam à seção de contato, que avisa que os canais estão sendo configurados.
Rode `npm run build` depois de alterar.

## O que preencher em `src/config.js`

- `contact.email`: botão "Enviar e-mail" no contato e link no rodapé. Vazio = não aparece.
- `social`: lista `{ label, url }`. Vazia = a coluna "Redes" não aparece.
- `siteUrl`: domínio definitivo. Depois de definido, troque `og:image` em `index.html` para a URL absoluta
  (ex.: `https://lores.com.br/og-image.png`). Alguns aplicativos exigem URL absoluta para a prévia de link.

## Portfólio

Em `src/data/projects.js`. Hoje só a Ulthor Suplementos (real, autorizada). O renderizador ainda aceita `concept: true` para estudos, que aparecem marcados como "Projeto conceitual".
Para um projeto real: `concept: false`, `image` em `/public/projetos/` (WebP recomendado, com `width`/`height`) e `url` opcional.

## Acessibilidade e movimento

- `prefers-reduced-motion`: nenhuma animação de rolagem; o GSAP nem é baixado.
- Navegação por teclado, link "pular para o conteúdo", menu móvel com foco preso e Esc.
- No celular: símbolo com menos camadas, sem parallax de cursor, serviços com ilustrações em linha.

## Pendências que dependem de terceiros

- Número de WhatsApp, e-mail e redes oficiais.
- Domínio definitivo (metadados absolutos, sitemap).
- Revisão jurídica da política de privacidade (dados do controlador/CNPJ).

## Fundadores (Sobre nós)

Em `src/data/team.js`. Campos vazios não aparecem no site:

- `role`: cargo na LORES.
- `bio`: 2 ou 3 frases, no tom do LinkedIn.
- `photo`: coloque a foto em `public/equipe/` (retrato 4:5, ~800×1000 px, de preferência .webp) e escreva o caminho, ex. `'/equipe/wandeilson.webp'`. Sem foto aparecem as iniciais.
- `linkedin`: URL completa do perfil. Com ela aparece o botão "Ver perfil no LinkedIn".
