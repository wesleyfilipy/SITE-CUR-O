# Legião Elite Empreendedora

Landing page de vendas do treinamento **Legião Elite Empreendedora** — site estático (HTML, CSS e JS puros, sem build).

## Como usar

Abra `index.html` no navegador (o quiz de entrada) ou publique a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, Hostinger etc.).

## Configuração

Edite apenas [`assets/js/config.js`](assets/js/config.js):

- `checkoutUrl` — link do checkout (Cakto). Todos os botões de compra usam este link.
- `forwardTrackingParams` — repassa UTMs, fbclid, gclid e ttclid da página para o checkout.
- `showInstallmentNoInterest` — `true` somente se o checkout tiver 12x sem juros.
- `producer` — nome, CPF/CNPJ, e-mail e cidade exibidos no rodapé e nas páginas legais.

## Quiz de entrada

Todo visitante começa pelo quiz (`index.html`). Perguntas, textos e resultado ficam em [`assets/js/quiz.js`](assets/js/quiz.js); o visual, em [`assets/css/quiz.css`](assets/css/quiz.css). No final, o botão leva para `oferta.html` repassando os parâmetros da URL (utm_*, fbclid etc.). Se houver Meta Pixel ou Google Tag Manager na página, o quiz envia os eventos `QuizStart`, `QuizComplete` e `QuizCTA`.

## Estrutura

```
index.html          quiz de entrada (leva para oferta.html com os UTMs)
oferta.html         landing page de vendas
termos.html         termos de uso
privacidade.html    política de privacidade
assets/css/         estilos
assets/js/          configuração e scripts
assets/img/         logotipo, brasão e favicon (SVG)
```
