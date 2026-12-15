# Legião Elite Empreendedora

Landing page de vendas do treinamento **Legião Elite Empreendedora** — site estático (HTML, CSS e JS puros, sem build).

## Como usar

Abra `index.html` no navegador ou publique a pasta em qualquer hospedagem estática (GitHub Pages, Netlify, Vercel, Hostinger etc.).

## Configuração

Edite apenas [`assets/js/config.js`](assets/js/config.js):

- `checkoutUrl` — link do checkout (Cakto). Todos os botões de compra usam este link.
- `forwardTrackingParams` — repassa UTMs, fbclid, gclid e ttclid da página para o checkout.
- `showInstallmentNoInterest` — `true` somente se o checkout tiver 12x sem juros.
- `producer` — nome, CPF/CNPJ, e-mail e cidade exibidos no rodapé e nas páginas legais.

## Estrutura

```
index.html          landing page
termos.html         termos de uso
privacidade.html    política de privacidade
assets/css/         estilos
assets/js/          configuração e scripts
assets/img/         logotipo, brasão e favicon (SVG)
```
