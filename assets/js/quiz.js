/*
 * ============================================================
 *  QUIZ DE ENTRADA — LEGIÃO ELITE EMPREENDEDORA
 *  Perguntas, textos e resultado ficam todos neste arquivo.
 *  No final, o visitante segue para a página de vendas (oferta.html)
 *  com os parâmetros de campanha da URL preservados.
 * ============================================================
 */
(function () {
  "use strict";

  var OFFER_PAGE = "oferta.html";
  var STORE_KEY = "legiao_quiz";

  var brl = new Intl.NumberFormat("pt-BR");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Conteúdo ---------- */

  // Perfil: vem da pergunta "momento"
  var PROFILES = {
    clt: {
      name: "Estrategista em Transição",
      text: "Você tem estabilidade, mas sabe que a sua renda tem teto e depende de outra pessoa. Seu perfil é ideal para construir uma renda no digital nas horas livres, sem largar o emprego, até ela começar a falar mais alto."
    },
    auto: {
      name: "Executor Independente",
      text: "Você já sabe trabalhar por conta própria. O problema é que a sua renda para quando você para. No digital, você pode construir algo que vende todos os meses, para muitas pessoas ao mesmo tempo, inclusive fora do Brasil."
    },
    busca: {
      name: "Conquistador em Ascensão",
      text: "Você está no momento certo para escolher um caminho novo, e escolher bem. Em vez de voltar a trocar horas por dinheiro, você pode aprender as habilidades que as empresas mais procuram e construir algo que é seu."
    },
    estudante: {
      name: "Pioneiro Digital",
      text: "Você tem o recurso mais valioso de todos: tempo pela frente. Quem aprende cedo a criar com inteligência artificial e a vender com anúncios sai anos na frente de quem passa a vida apenas consumindo."
    },
    empreendedor: {
      name: "Fundador Escalável",
      text: "Você já tem cabeça de dono. O que falta é dominar as duas alavancas que fazem um negócio crescer hoje: inteligência artificial para criar e tráfego pago para vender, no Brasil e no exterior."
    }
  };

  // Caminho: vem da pergunta "caminho". Cada um tem a sua conta e o seu plano.
  var PATHS = {
    app: {
      name: "Apps e SaaS com IA",
      text: "Você quer construir um ativo: um aplicativo, jogo ou plataforma SaaS que é seu e cobra assinatura todo mês. Com Claude Code e outras IAs, você desenvolve sem precisar de uma equipe, publica na App Store e no Google Play e divulga com anúncios e influenciadores.",
      price: 30, unit: "assinantes", per: "por mês",
      phrase: function (n) { return brl.format(n) + " pessoas pagando uma assinatura de R$30 no seu app ou SaaS"; },
      alt: function (n) { return brl.format(n) + " assinantes de R$30 no seu app ou SaaS"; },
      plan: "build"
    },
    servico: {
      name: "Gestor de Tráfego",
      text: "Toda empresa precisa de clientes, e a maioria não sabe anunciar. Dominando Facebook, Instagram, Google, TikTok e Pinterest Ads, você pode cobrar uma mensalidade de cada empresa para cuidar dos anúncios dela. Começa com um cliente, depois dois, depois cinco.",
      price: 1500, unit: "empresas", per: "por mês cada",
      phrase: function (n) { return "apenas " + brl.format(n) + " empresas pagando R$1.500 por mês para você cuidar dos anúncios delas"; },
      alt: function (n) { return brl.format(n) + " empresas pagando R$1.500/mês pela sua gestão de tráfego"; },
      plan: "servico"
    },
    negocio: {
      name: "Crescimento do Próprio Negócio",
      text: "Você tem, ou quer ter, um negócio e precisa de mais clientes. Você vai aprender a anunciar no Facebook, Instagram, Google, TikTok e Pinterest para colocar o seu negócio na frente de quem está pronto para comprar, e ainda usar IA para criar o seu site, sistema ou app.",
      price: 200, unit: "clientes novos", per: "ticket médio", daily: true,
      phrase: function (n) { return brl.format(n) + " clientes novos por mês vindos dos anúncios, com ticket médio de R$200"; },
      alt: function (n) { return brl.format(n) + " clientes novos de R$200 vindos dos anúncios"; },
      plan: "negocio"
    },
    produto: {
      name: "Criador de Produtos Digitais",
      text: "Você quer criar algo uma vez e vender muitas vezes: um produto digital, um app ou um SaaS. Você aprende a criar com inteligência artificial e a vender com tráfego pago e influenciadores, no Brasil e no exterior.",
      price: 97, unit: "vendas", per: "cada", daily: true,
      phrase: function (n) { return brl.format(n) + " vendas de um produto digital de R$97"; },
      alt: function (n) { return brl.format(n) + " vendas de um produto digital de R$97"; },
      plan: "build"
    },
    indeciso: {
      name: "Empreendedor Digital Completo",
      text: "Você não precisa escolher agora. Na Legião você aprende os caminhos juntos: criar apps e SaaS com IA, anunciar para empresas e para o seu próprio negócio e vender produtos digitais. Na prática, você descobre qual rende mais para você.",
      price: 30, unit: "assinantes", per: "por mês",
      phrase: function (n) { return brl.format(n) + " pessoas pagando uma assinatura de R$30 no seu app ou SaaS"; },
      alt: function (n) { return brl.format(n) + " assinantes de R$30 no seu app ou SaaS"; },
      plan: "build"
    }
  };

  var PLANS = {
    build: [
      { icon: "i-ai", title: "IA e Claude Code", text: "Use inteligência artificial para programar, criar e automatizar, mesmo começando do zero." },
      { icon: "i-phone", title: "Crie o seu produto", text: "Aplicativo iOS e Android, jogo, SaaS ou produto digital, do primeiro código à versão final." },
      { icon: "i-repeat", title: "Monetize", text: "Assinaturas com RevenueCat, vendas e receita recorrente. Publicação na App Store e no Google Play." },
      { icon: "i-megaphone", title: "Anuncie", text: "Facebook, Instagram, Google, TikTok e Pinterest Ads para conquistar clientes." },
      { icon: "i-globe", title: "Ganhe o mundo", text: "Influenciadores e clipadores nos Estados Unidos, Canadá, Europa e Austrália." }
    ],
    servico: [
      { icon: "i-megaphone", title: "Domine as plataformas", text: "Facebook, Instagram, Google, TikTok e Pinterest Ads, do zero." },
      { icon: "i-trend", title: "Crie, teste e otimize", text: "Campanhas, públicos, criativos e métricas que mostram resultado." },
      { icon: "i-users", title: "Influenciadores e UGC", text: "Plataformas para contratar criadores no Brasil, EUA, Canadá, Europa e Austrália." },
      { icon: "i-coin", title: "Venda o seu serviço", text: "Preste serviço de tráfego pago para empresas e cobre por mês." },
      { icon: "i-ai", title: "IA a seu favor", text: "Use IA e Claude Code para criar ferramentas, sistemas e SaaS para seus clientes." }
    ],
    negocio: [
      { icon: "i-ai", title: "IA e Claude Code", text: "Crie o site, o sistema ou o app do seu negócio com inteligência artificial." },
      { icon: "i-megaphone", title: "Facebook e Instagram Ads", text: "Anúncios para quem tem o perfil do seu cliente." },
      { icon: "i-search", title: "Google Ads", text: "Apareça para quem já está procurando o que você vende." },
      { icon: "i-video", title: "TikTok e Pinterest Ads", text: "Alcance novos públicos com vídeos e imagens." },
      { icon: "i-users", title: "Influenciadores", text: "Criadores divulgando o seu negócio no Brasil e no exterior." }
    ]
  };

  var ARSENAL = [
    "Claude Code e IA", "Apps iOS e Android", "Jogos", "SaaS",
    "Facebook e Instagram Ads", "Google Ads", "TikTok Ads", "Pinterest Ads",
    "Tráfego para o seu negócio", "Tráfego como serviço para empresas",
    "Influenciadores nos EUA, Canadá, Europa e Austrália",
    "Produtos digitais", "App Store e Google Play"
  ];

  var OBSTACLES = {
    programar: {
      label: "Não sei programar",
      title: "Você não precisa chegar sabendo programar.",
      text: "Com Claude Code e outras ferramentas de inteligência artificial, você descreve o que quer e a IA escreve o código junto com você. Você aprende os fundamentos e a guiar a IA, começando do zero."
    },
    comecar: {
      label: "Não sabia por onde começar",
      title: "O que faltava era um mapa, não capacidade.",
      text: "O caminho tem etapas claras: aprender a usar a IA, criar o seu produto, monetizar, anunciar e escalar. O treinamento segue essa ordem, uma aula de cada vez."
    },
    dinheiro: {
      label: "Achava que precisava de muito dinheiro",
      title: "Antes era preciso uma equipe. Hoje, não.",
      text: "Com inteligência artificial, uma pessoa sozinha consegue criar o que antes exigia programadores e agência. E caminhos como prestar serviço de tráfego para empresas começam sem estoque e sem equipe."
    },
    divulgar: {
      label: "Não sei anunciar nem vender",
      title: "Vender é uma habilidade que se aprende.",
      text: "Você aprende Facebook, Instagram, Google, TikTok e Pinterest Ads do zero, além de plataformas para contratar influenciadores no Brasil e no exterior. Divulgar deixa de ser obstáculo e pode virar até um serviço que você vende."
    },
    tempo: {
      label: "Falta de tempo",
      title: "Você não precisa largar nada para começar.",
      text: "As aulas são on-line e você avança no seu ritmo. Um pouco por dia já é suficiente para construir, aula por aula, a sua nova fonte de renda, sem abandonar o que você faz hoje."
    }
  };

  var MOTIVES = {
    dividas: "quitar suas dívidas",
    familia: "ter mais tempo com a sua família",
    patrao: "deixar de depender de um emprego",
    patrimonio: "construir patrimônio",
    liberdade: "trabalhar de qualquer lugar do mundo"
  };

  var TIME_LABEL = { "30m": "30 minutos", "1h": "1 hora", "2h": "2 horas", "3h": "mais de 2 horas" };

  function money(v) { return "R$" + brl.format(v); }
  function goalOf(a) { return parseInt(a.meta, 10) || 10000; }
  function pathOf(a) { return PATHS[a.caminho] || PATHS.indeciso; }
  function unitsFor(path, goal) { return Math.ceil(goal / path.price); }
  function perDay(path, n) {
    var d = n / 30;
    if (!path.daily || n < 30) return "";
    if (d < 1) return "menos de 1 por dia";
    return "cerca de " + brl.format(Math.ceil(d)) + " por dia";
  }

  var STEPS = [
    { type: "intro" },
    {
      type: "q", key: "momento",
      title: "Qual destas frases descreve melhor o seu momento?",
      options: [
        { v: "clt", label: "Trabalho de carteira assinada e quero uma renda que não dependa do meu chefe" },
        { v: "auto", label: "Sou autônomo(a) e a minha renda depende 100% do meu tempo" },
        { v: "busca", label: "Estou buscando uma nova fonte de renda" },
        { v: "estudante", label: "Sou estudante e quero começar algo meu" },
        { v: "empreendedor", label: "Já tenho um negócio e quero fazer ele crescer" }
      ]
    },
    {
      type: "q", key: "caminho",
      title: "Qual destes caminhos mais te atrai hoje?",
      sub: "Não existe resposta errada: você aprende todos eles na Legião.",
      options: [
        { v: "app", label: "Criar meus próprios aplicativos, jogos ou SaaS com inteligência artificial" },
        { v: "servico", label: "Prestar serviço de tráfego pago para empresas e ganhar por cliente" },
        { v: "negocio", label: "Anunciar e fazer crescer o meu próprio negócio" },
        { v: "produto", label: "Criar e vender os meus próprios produtos digitais" },
        { v: "indeciso", label: "Ainda não sei, quero descobrir o que combina comigo" }
      ]
    },
    {
      type: "q", key: "meta",
      title: "Quanto você gostaria de ganhar a mais por mês?",
      sub: "Pense em um valor que mudaria a sua vida de verdade.",
      options: [
        { v: "3000", label: "Até R$3 mil por mês" },
        { v: "5000", label: "Cerca de R$5 mil por mês" },
        { v: "10000", label: "Cerca de R$10 mil por mês" },
        { v: "30000", label: "R$30 mil ou mais por mês" }
      ]
    },
    {
      type: "info", name: "conta",
      render: function (a) {
        var goal = goalOf(a);
        var path = pathOf(a);
        var n = unitsFor(path, goal);
        var day = perDay(path, n);
        var others = ["app", "servico", "produto", "negocio"].filter(function (k) {
          return PATHS[k] !== path && !(path === PATHS.indeciso && k === "app");
        });
        return '' +
          '<p class="qz-eyebrow">Agora, uma conta simples</p>' +
          '<h2 class="qz-title" tabindex="-1">Para chegar a <span class="gold-text">' + money(goal) + ' por mês</span>, do que você precisaria?</h2>' +
          '<div class="qz-math">' +
            '<div><b>' + brl.format(n) + '</b><small>' + path.unit + '</small></div>' +
            '<span aria-hidden="true">×</span>' +
            '<div><b>' + money(path.price) + '</b><small>' + path.per + '</small></div>' +
            '<span aria-hidden="true">=</span>' +
            '<div class="qz-math-total"><b>' + money(n * path.price) + '</b><small>todo mês</small></div>' +
          '</div>' +
          '<p class="qz-sub">Só isso: <strong>' + path.phrase(n) + '</strong>' + (day ? ', ' + day : '') + '.</p>' +
          '<div class="qz-alt"><p>Outros caminhos que você também aprende para chegar à mesma meta:</p><ul>' +
            others.map(function (k) {
              return '<li><svg aria-hidden="true"><use href="#i-check"/></svg>' + PATHS[k].alt(unitsFor(PATHS[k], goal)) + '</li>';
            }).join('') +
          '</ul></div>' +
          '<p class="qz-note">Simulações ilustrativas, em valores brutos, antes de taxas, custos e impostos. Não são promessa de ganhos.</p>';
      }
    },
    {
      type: "q", key: "compra",
      title: "Nos últimos 30 dias, você comprou algo depois de ver um anúncio, ou pagou alguma assinatura de aplicativo?",
      options: [
        { v: "ambos", label: "Sim, as duas coisas" },
        { v: "anuncio", label: "Sim, comprei algo que vi em um anúncio" },
        { v: "assinatura", label: "Sim, pago assinaturas de apps" },
        { v: "nao", label: "Acho que não" }
      ]
    },
    {
      type: "info", name: "lado",
      render: function (a) {
        var you = a.compra === "nao"
          ? "Mesmo sem perceber, você vê dezenas de anúncios por dia. Cada um deles foi pago por alguém, e alguém foi pago para criá-lo."
          : "Hoje, você está do lado de quem paga. No final deste teste, você vai ver o caminho para passar para o lado de quem recebe.";
        return '' +
          '<p class="qz-eyebrow">Repare em uma coisa</p>' +
          '<h2 class="qz-title" tabindex="-1">Toda compra que você faz deixa <span class="gold-text">alguém do outro lado</span> lucrando.</h2>' +
          '<div class="qz-sides">' +
            '<div class="qz-side"><svg aria-hidden="true"><use href="#i-phone"/></svg><b>Quem compra</b><small>Vê o anúncio, clica, paga. Todo mês, sem pensar.</small></div>' +
            '<div class="qz-side is-gold"><svg aria-hidden="true"><use href="#i-coin"/></svg><b>Quem lucra</b>' +
              '<ul><li>Quem criou o app ou produto</li><li>A empresa que anunciou</li><li>O gestor que fez os anúncios</li></ul></div>' +
          '</div>' +
          '<p class="qz-sub">' + you + '</p>';
      }
    },
    {
      type: "q", key: "obstaculo",
      title: "O que mais te impediu de começar no digital até hoje?",
      options: Object.keys(OBSTACLES).map(function (k) { return { v: k, label: OBSTACLES[k].label }; })
    },
    {
      type: "info", name: "obstaculo",
      render: function (a) {
        var o = OBSTACLES[a.obstaculo] || OBSTACLES.comecar;
        return '' +
          '<p class="qz-eyebrow">Boa notícia: esse obstáculo tem solução</p>' +
          '<h2 class="qz-title" tabindex="-1">' + o.title + '</h2>' +
          '<div class="qz-quote"><svg aria-hidden="true"><use href="#i-shield"/></svg><p>' + o.text + '</p></div>' +
          '<p class="qz-sub">Quem consegue não é quem nasceu sabendo. É quem teve um passo a passo e começou.</p>';
      }
    },
    {
      type: "q", key: "tempo",
      title: "Quanto tempo por dia você consegue dedicar ao seu projeto?",
      options: [
        { v: "30m", label: "Cerca de 30 minutos" },
        { v: "1h", label: "Cerca de 1 hora" },
        { v: "2h", label: "Cerca de 2 horas" },
        { v: "3h", label: "Mais de 2 horas" }
      ]
    },
    {
      type: "q", key: "seguidores",
      title: "Quantos seguidores você tem hoje nas redes sociais?",
      options: [
        { v: "0", label: "Quase nenhum" },
        { v: "1k", label: "Até 1 mil" },
        { v: "10k", label: "Entre 1 mil e 10 mil" },
        { v: "mais", label: "Mais de 10 mil" }
      ]
    },
    {
      type: "info", name: "seguidores",
      render: function (a) {
        var lead = a.seguidores === "0" || a.seguidores === "1k"
          ? "Poucos seguidores? Isso não te atrapalha."
          : "Seus seguidores ajudam, mas não são o principal.";
        return '' +
          '<p class="qz-eyebrow">' + lead + '</p>' +
          '<h2 class="qz-title" tabindex="-1">Você <span class="gold-text">não precisa ser influenciador</span> para vender.</h2>' +
          '<p class="qz-sub">Você pode anunciar no Facebook, Instagram, Google, TikTok e Pinterest, e contratar clipadores e criadores UGC para publicar vídeos curtos sobre o que você vende.</p>' +
          '<div class="qz-math">' +
            '<div><b>100 mil</b><small>visualizações</small></div>' +
            '<span aria-hidden="true">×</span>' +
            '<div><b>R$1</b><small>por mil</small></div>' +
            '<span aria-hidden="true">=</span>' +
            '<div class="qz-math-total"><b>R$100</b><small>de campanha</small></div>' +
          '</div>' +
          '<p class="qz-note">Exemplo ilustrativo. Valores e regras variam conforme a plataforma de campanhas.</p>';
      }
    },
    {
      type: "q", key: "mundo",
      title: "Você já pensou em vender para clientes dos Estados Unidos, Canadá, Europa ou Austrália?",
      options: [
        { v: "nunca", label: "Nunca pensei nisso" },
        { v: "impossivel", label: "Já pensei, mas achei que era impossível para mim" },
        { v: "objetivo", label: "Sim, é um dos meus objetivos" }
      ]
    },
    {
      type: "info", name: "mundo",
      render: function (a) {
        var lead = {
          nunca: "Pouca gente pensa nisso, e é aí que está a oportunidade",
          impossivel: "Não é impossível. É só um caminho que pouca gente conhece",
          objetivo: "Então você está no lugar certo"
        }[a.mundo] || "Pouca gente pensa nisso";
        return '' +
          '<p class="qz-eyebrow">' + lead + '</p>' +
          '<h2 class="qz-title" tabindex="-1">O seu negócio <span class="gold-text">não precisa ter fronteira</span>.</h2>' +
          '<ul class="qz-countries">' +
            ['Estados Unidos', 'Canadá', 'Europa', 'Austrália', 'Brasil'].map(function (c) {
              return '<li><svg aria-hidden="true"><use href="#i-globe"/></svg>' + c + '</li>';
            }).join('') +
          '</ul>' +
          '<p class="qz-sub">Apps na App Store e no Google Play, SaaS e produtos digitais podem ser vendidos para qualquer país. E existem plataformas para contratar influenciadores e clipadores nos Estados Unidos, no Canadá, na Europa e na Austrália para divulgar o que você criou.</p>' +
          '<div class="qz-quote"><svg aria-hidden="true"><use href="#i-coin"/></svg><p>Cada venda em dólar ou em euro vale várias vezes mais quando vira real.</p></div>';
      }
    },
    {
      type: "q", key: "motivo",
      title: function (a) { return "Imagine o digital te rendendo " + money(goalOf(a)) + " por mês. O que mudaria primeiro na sua vida?"; },
      options: [
        { v: "dividas", label: "Eu quitaria as minhas dívidas" },
        { v: "familia", label: "Teria mais tempo com a minha família" },
        { v: "patrao", label: "Deixaria de depender de patrão ou de emprego" },
        { v: "patrimonio", label: "Investiria e construiria patrimônio" },
        { v: "liberdade", label: "Trabalharia de qualquer lugar do mundo" }
      ]
    },
    {
      type: "q", key: "decisao",
      title: "Se você tivesse um passo a passo completo, criar com IA, anunciar no Facebook, Google, TikTok e Pinterest e vender no Brasil e no exterior, começaria agora?",
      options: [
        { v: "hoje", label: "Sim, começaria hoje mesmo" },
        { v: "orcamento", label: "Sim, se coubesse no meu orçamento" },
        { v: "talvez", label: "Talvez, preciso entender melhor" }
      ]
    },
    { type: "loading" },
    { type: "result" }
  ];

  var TOTAL_Q = STEPS.filter(function (s) { return s.type === "q"; }).length;

  /* ---------- Estado ---------- */

  var stage = document.querySelector("[data-stage]");
  var backBtn = document.querySelector("[data-back]");
  var countEl = document.querySelector("[data-count]");
  var progressWrap = document.querySelector("[data-progress-wrap]");
  var progressBar = document.querySelector("[data-progress]");
  if (!stage) return;

  var answers = {};
  var history = [];
  var index = 0;

  function save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* sem armazenamento */ }
  }

  // Link da página de vendas com UTMs, fbclid etc. da URL atual
  function offerUrl() {
    return OFFER_PAGE + window.location.search;
  }

  function track(name, data) {
    try {
      if (typeof window.fbq === "function") window.fbq("trackCustom", name, data || {});
      if (Array.isArray(window.dataLayer)) {
        var ev = { event: name };
        for (var k in data) ev[k] = data[k];
        window.dataLayer.push(ev);
      }
    } catch (e) { /* rastreamento é opcional */ }
  }

  /* ---------- Renderização ---------- */

  function questionNumber(i) {
    var n = 0;
    for (var j = 1; j <= i; j++) if (STEPS[j].type === "q") n++;
    return n;
  }

  function updateChrome() {
    var step = STEPS[index];
    var inQuiz = step.type === "q" || step.type === "info";
    var n = questionNumber(index);
    backBtn.hidden = !inQuiz || history.length === 0;
    progressWrap.hidden = step.type === "intro";
    countEl.textContent = inQuiz ? n + "/" + TOTAL_Q : "";
    var pct = step.type === "intro" ? 0 : inQuiz ? Math.round((n / TOTAL_Q) * 100) : 100;
    progressBar.style.width = pct + "%";
    progressBar.setAttribute("aria-valuenow", String(pct));
  }

  function show(html, focusTitle) {
    var wrap = document.createElement("div");
    wrap.className = "qz-step";
    wrap.innerHTML = html;
    stage.replaceChildren(wrap);
    if (!reduceMotion) {
      wrap.classList.add("enter");
      requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.remove("enter"); }); });
    }
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    if (focusTitle) {
      var t = wrap.querySelector(".qz-title");
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    }
    return wrap;
  }

  function go(i, fromBack) {
    if (!fromBack && i !== index) history.push(index);
    index = i;
    updateChrome();
    var step = STEPS[index];
    if (step.type === "intro") renderIntro();
    else if (step.type === "q") renderQuestion(step);
    else if (step.type === "info") renderInfo(step);
    else if (step.type === "loading") renderLoading();
    else renderResult();
  }

  function next() { go(index + 1); }

  function renderIntro() {
    var tools = ["Claude Code", "Apps e SaaS", "Facebook Ads", "Google Ads", "TikTok Ads", "Pinterest Ads", "Influenciadores", "Produtos digitais"];
    var html = '' +
      '<img class="qz-crest" src="assets/img/brasao-leao.webp" alt="" width="372" height="380">' +
      '<p class="qz-eyebrow">Teste gratuito · leva 1 minuto</p>' +
      '<h1 class="qz-title qz-title-xl">Qual é o seu caminho para <span class="gold-text">ganhar dinheiro no digital</span>?</h1>' +
      '<p class="qz-sub">Responda ' + TOTAL_Q + ' perguntas rápidas e descubra o seu perfil, qual caminho combina mais com você (criar apps e SaaS com IA, prestar serviço de tráfego pago para empresas, fazer o seu negócio crescer ou vender os seus próprios produtos digitais) e quanto ele poderia render.</p>' +
      '<ul class="qz-tools" aria-label="Assuntos do treinamento">' + tools.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
      '<ul class="qz-perks">' +
        '<li><svg aria-hidden="true"><use href="#i-crown"/></svg>Seu perfil</li>' +
        '<li><svg aria-hidden="true"><use href="#i-trend"/></svg>Seu caminho ideal</li>' +
        '<li><svg aria-hidden="true"><use href="#i-users"/></svg>Sua meta em números</li>' +
      '</ul>' +
      '<button class="btn btn-gold btn-lg btn-shine qz-cta" type="button" data-start>Começar o teste <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
      '<p class="qz-micro"><svg aria-hidden="true"><use href="#i-lock"/></svg>Sem cadastro · resultado na hora</p>';
    var wrap = show(html, false);
    wrap.querySelector("[data-start]").addEventListener("click", function () {
      track("QuizStart");
      next();
    });
  }

  function renderQuestion(step) {
    var title = typeof step.title === "function" ? step.title(answers) : step.title;
    var current = answers[step.key];
    var html = '' +
      '<p class="qz-eyebrow">Pergunta ' + questionNumber(index) + ' de ' + TOTAL_Q + '</p>' +
      '<h2 class="qz-title" id="qz-q">' + title + '</h2>' +
      (step.sub ? '<p class="qz-sub">' + step.sub + '</p>' : '') +
      '<div class="qz-options" role="group" aria-labelledby="qz-q">' +
        step.options.map(function (o) {
          var sel = current === o.v;
          return '<button type="button" class="qz-opt' + (sel ? ' is-selected' : '') + '" data-v="' + o.v + '" aria-pressed="' + sel + '">' +
            '<span class="qz-radio" aria-hidden="true"><svg><use href="#i-check"/></svg></span>' +
            '<span>' + o.label + '</span></button>';
        }).join('') +
      '</div>';
    var wrap = show(html, history.length > 0);
    var locked = false;
    wrap.querySelectorAll(".qz-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (locked) return;
        locked = true;
        wrap.querySelectorAll(".qz-opt").forEach(function (b) {
          b.classList.toggle("is-selected", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        answers[step.key] = btn.getAttribute("data-v");
        setTimeout(next, reduceMotion ? 120 : 380);
      });
    });
  }

  function renderInfo(step) {
    var html = step.render(answers) +
      '<button class="btn btn-gold btn-lg qz-cta" type="button" data-next>Continuar <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>';
    var wrap = show(html, true);
    wrap.querySelector("[data-next]").addEventListener("click", next);
  }

  function renderLoading() {
    var items = ["Perfil empreendedor", "Caminho com mais afinidade", "Meta de renda", "Obstáculos e soluções", "Plano recomendado"];
    var html = '' +
      '<div class="qz-loader" aria-hidden="true"><span></span></div>' +
      '<h2 class="qz-title" tabindex="-1">Analisando as suas respostas…</h2>' +
      '<ul class="qz-checks">' + items.map(function (t) {
        return '<li><span class="qz-tick"><svg aria-hidden="true"><use href="#i-check"/></svg></span>' + t + '</li>';
      }).join('') + '</ul>';
    var wrap = show(html, true);
    var lis = wrap.querySelectorAll(".qz-checks li");
    var delay = reduceMotion ? 150 : 650;
    lis.forEach(function (li, i) {
      setTimeout(function () { li.classList.add("done"); }, delay * (i + 1));
    });
    setTimeout(function () {
      // O resultado substitui a análise: voltar a partir dele leva ao início
      history = [];
      next();
    }, delay * (lis.length + 1));
  }

  function score(a) {
    var s = 82;
    s += { hoje: 9, orcamento: 7, talvez: 3 }[a.decisao] || 0;
    s += { "30m": 2, "1h": 3, "2h": 4, "3h": 5 }[a.tempo] || 0;
    s += { objetivo: 3, impossivel: 2, nunca: 1 }[a.mundo] || 0;
    return Math.min(s, 98);
  }

  function renderResult() {
    var a = answers;
    var profile = PROFILES[a.momento] || PROFILES.busca;
    var path = pathOf(a);
    var goal = goalOf(a);
    var n = unitsFor(path, goal);
    var obstacle = OBSTACLES[a.obstaculo] || OBSTACLES.comecar;
    var motive = MOTIVES[a.motivo] || MOTIVES.liberdade;
    var time = TIME_LABEL[a.tempo] || "1 hora";
    var plan = PLANS[path.plan];
    var pct = score(a);

    save({ answers: a, at: Date.now() });
    track("QuizComplete", { perfil: a.momento, caminho: a.caminho, meta: goal, obstaculo: a.obstaculo, decisao: a.decisao });

    var priceNote = a.decisao === "orcamento"
      ? 'Você disse que começaria se coubesse no orçamento. A inscrição custa <strong>menos que um hambúrguer por mês</strong>, em até 12 vezes.'
      : 'Tudo isso por <strong>menos que um hambúrguer por mês</strong>, em até 12 vezes.';

    var html = '' +
      '<p class="qz-eyebrow">Resultado do teste</p>' +
      '<p class="qz-profile-label">Seu perfil:</p>' +
      '<h2 class="qz-title qz-title-xl" tabindex="-1"><span class="gold-text">' + profile.name + '</span></h2>' +
      '<div class="qz-meter">' +
        '<div class="qz-meter-head"><span>Compatibilidade com o empreendedorismo digital</span><b data-pct>' + pct + '%</b></div>' +
        '<div class="qz-meter-track"><div class="qz-meter-fill" data-fill style="width:' + (reduceMotion ? pct : 0) + '%"></div></div>' +
      '</div>' +
      '<p class="qz-sub">' + profile.text + '</p>' +

      '<div class="qz-path">' +
        '<p class="qz-eyebrow">Seu caminho recomendado</p>' +
        '<h3 class="qz-path-name">' + path.name + '</h3>' +
        '<p>' + path.text + '</p>' +
      '</div>' +

      '<div class="qz-cards">' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-trend"/></svg></span><small>Sua meta</small>' +
          '<b>' + money(goal) + '/mês = ' + brl.format(n) + ' ' + path.unit + '</b>' +
          '<p>A ' + money(path.price) + ' ' + path.per + '.' + (perDay(path, n) ? ' É ' + perDay(path, n) + '.' : '') + '</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-shield"/></svg></span><small>Seu obstáculo</small>' +
          '<b>“' + obstacle.label + '”</b>' +
          '<p>' + obstacle.title + '</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-heart"/></svg></span><small>Seu motivo</small>' +
          '<b>Você quer ' + motive + '.</b>' +
          '<p>O digital permite vender todos os dias, para muita gente, até fora do Brasil.</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-clock"/></svg></span><small>Seu ritmo</small>' +
          '<b>' + time.charAt(0).toUpperCase() + time.slice(1) + ' por dia</b>' +
          '<p>Aulas on-line para avançar no seu ritmo, uma etapa de cada vez.</p></div>' +
      '</div>' +

      '<h3 class="qz-h3">Seu plano em 5 etapas</h3>' +
      '<ol class="qz-plan">' + plan.map(function (p, i) {
        return '<li><span class="qz-plan-n">' + (i + 1) + '</span><span class="qz-plan-ic"><svg aria-hidden="true"><use href="#' + p.icon + '"/></svg></span>' +
          '<div><b>' + p.title + '</b><p>' + p.text + '</p></div></li>';
      }).join('') + '</ol>' +

      '<h3 class="qz-h3">E você ainda leva tudo isto</h3>' +
      '<ul class="qz-arsenal">' + ARSENAL.map(function (t) {
        return '<li><svg aria-hidden="true"><use href="#i-check"/></svg>' + t + '</li>';
      }).join('') + '</ul>' +

      '<div class="qz-next">' +
        '<p class="qz-eyebrow">Seu próximo passo</p>' +
        '<p class="qz-next-text">Preparamos uma apresentação que mostra o treinamento completo, do zero até vender no Brasil e no exterior. <strong>Assista com atenção até o final.</strong></p>' +
        '<p class="qz-budget"><svg aria-hidden="true"><use href="#i-coin"/></svg><span>' + priceNote + '</span></p>' +
        '<a class="btn btn-gold btn-xl btn-shine qz-cta" href="' + offerUrl() + '" data-go>' +
          '<svg class="qz-play" aria-hidden="true"><use href="#i-play"/></svg>Assistir à apresentação <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
        '<p class="qz-micro">Daqui a 12 meses, você pode estar no mesmo lugar ou com um negócio digital funcionando. A diferença é o que você decide hoje.</p>' +
      '</div>' +
      '<button class="qz-restart" type="button" data-restart>Refazer o teste</button>';

    var wrap = show(html, true);

    if (!reduceMotion) {
      var fill = wrap.querySelector("[data-fill]");
      var pctEl = wrap.querySelector("[data-pct]");
      var start = null;
      var dur = 1400;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        fill.style.width = (pct * eased) + "%";
        pctEl.textContent = Math.round(pct * eased) + "%";
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    wrap.querySelector("[data-go]").addEventListener("click", function () {
      track("QuizCTA", { perfil: a.momento, caminho: a.caminho });
    });
    wrap.querySelector("[data-restart]").addEventListener("click", function () {
      answers = {};
      history = [];
      go(1, true);
    });
  }

  backBtn.addEventListener("click", function () {
    if (!history.length) return;
    var prev = history.pop();
    // Pula etapas automáticas ao voltar
    while (STEPS[prev] && STEPS[prev].type === "loading" && history.length) prev = history.pop();
    go(prev, true);
  });

  go(0, true);
})();
