/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE — LEGIÃO ELITE EMPREENDEDORA
 *  Edite apenas este arquivo para trocar checkout e dados do produtor.
 * ============================================================
 */
window.LEGIAO_CONFIG = {
  // Link do checkout externo (Cakto). Todos os botões de compra usam este link.
  checkoutUrl: "https://pay.cakto.com.br/m7dvguq_1412621",

  // Repassa parâmetros de campanha (utm_*, fbclid, gclid, ttclid, src, sck)
  // da URL da página para o checkout, para rastrear a origem das vendas.
  forwardTrackingParams: true,

  // Deixe "true" SOMENTE se o checkout estiver configurado com 12x SEM JUROS.
  // Quando true, a oferta exibe "12x de R$28,92 sem juros".
  showInstallmentNoInterest: false,

  // Dados exibidos no rodapé e nas páginas de Termos e Privacidade.
  producer: {
    name: "[Nome do produtor ou razão social]",
    document: "[CPF/CNPJ]",
    email: "contato@seudominio.com.br",
    city: "[Cidade/UF]"
  }
};
