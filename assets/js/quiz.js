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
  var SUB_PRICE = 30;            // preço de assinatura usado nas simulações (R$/mês)
  var STORE_KEY = "legiao_quiz";

  var brl = new Intl.NumberFormat("pt-BR");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Conteúdo ---------- */

  var PROFILES = {
    clt: {
      name: "Estrategista em Transição",
      text: "Você tem estabilidade, mas sabe que a sua renda tem teto e depende de outra pessoa. Seu perfil é ideal para construir um aplicativo nas horas livres, sem largar o emprego, até a receita recorrente começar a falar mais alto."
    },
    auto: {
      name: "Executor Independente",
      text: "Você já sabe trabalhar por conta própria. O problema é que a sua renda para quando você para. Um app por assinatura funciona ao contrário: é um produto que você constrói uma vez e pode vender todos os meses, para muitas pessoas ao mesmo tempo."
    },
    busca: {
      name: "Conquistador em Ascensão",
      text: "Você está no momento certo para escolher um caminho novo, e escolher bem. Em vez de voltar a trocar horas por dinheiro, você pode construir um ativo digital: um aplicativo que é seu e pode ser vendido para o mundo inteiro."
    },
    estudante: {
      name: "Pioneiro Digital",
      text: "Você tem o recurso mais valioso de todos: tempo pela frente. Quem aprende cedo a criar e vender software sai anos na frente de quem passa a vida apenas usando os aplicativos dos outros."
    },
    empreendedor: {
      name: "Fundador Escalável",
      text: "Você já tem cabeça de dono. O que falta é um produto que cresça sem estoque e sem aumentar a equipe na mesma proporção: software. Um app ou SaaS pode atender 10 ou 10 mil clientes com a mesma base de código."
    }
  };

  var OBSTACLES = {
    programar: {
      label: "Não sei programar",
      title: "Você não precisa chegar sabendo programar.",
      text: "No treinamento você aprende os fundamentos e o desenvolvimento assistido por inteligência artificial: a IA escreve código junto com você, e você aprende a guiá-la. Começa do zero, com o ambiente instalado passo a passo."
    },
    comecar: {
      label: "Não sabia por onde começar",
      title: "O que faltava era um mapa, não capacidade.",
      text: "O caminho tem etapas claras: preparar o ambiente, criar o app, configurar as assinaturas, publicar nas lojas e divulgar. O treinamento segue exatamente essa ordem, uma aula de cada vez."
    },
    dinheiro: {
      label: "Achava que precisava de muito dinheiro",
      title: "Antes era preciso uma equipe. Hoje, não.",
      text: "Com inteligência artificial e ferramentas modernas, uma pessoa sozinha consegue desenvolver, publicar e divulgar o próprio aplicativo, sem contratar programadores nem agência."
    },
    divulgar: {
      label: "Não saberia divulgar",
      title: "Divulgar é uma habilidade que se aprende.",
      text: "Você não precisa ser influenciador. Dá para contratar clipadores e criadores UGC, em muitas campanhas pagando por mil visualizações, e anunciar no Google, na Meta e no TikTok. Tudo isso faz parte do treinamento."
    },
    tempo: {
      label: "Falta de tempo",
      title: "Você não precisa largar nada para começar.",
      text: "As aulas são on-line e você avança no seu ritmo. Um pouco por dia já é suficiente para construir o seu app, aula por aula, sem abandonar o que você faz hoje."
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

  var PLAN = [
    { icon: "i-code", title: "Ambiente e primeiro app", text: "VS Code, Android Studio, Expo e seu primeiro aplicativo rodando no emulador." },
    { icon: "i-ai", title: "Seu app iOS e Android com IA", text: "React Native, Expo, APIs e programação assistida por inteligência artificial." },
    { icon: "i-repeat", title: "Assinaturas com RevenueCat", text: "Configure planos mensais e receba de quem usa o seu app." },
    { icon: "i-upload", title: "Publicação nas lojas", text: "Do build de produção à aprovação na Apple App Store e no Google Play." },
    { icon: "i-megaphone", title: "Divulgação", text: "Clipadores, criadores UGC e Google Ads para conquistar usuários." }
  ];

  function money(v) { return "R$" + brl.format(v); }
  function subsFor(goal) { return Math.ceil(goal / SUB_PRICE); }
  function goalOf(a) { return parseInt(a.meta, 10) || 10000; }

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
        { v: "empreendedor", label: "Já empreendo e quero um produto digital que escale" }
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
        var subs = subsFor(goal);
        return '' +
          '<p class="qz-eyebrow">Agora, uma conta simples</p>' +
          '<h2 class="qz-title" tabindex="-1">Para chegar a <span class="gold-text">' + money(goal) + ' por mês</span>, quantas pessoas você precisaria?</h2>' +
          '<div class="qz-math">' +
            '<div><b>' + brl.format(subs) + '</b><small>assinantes</small></div>' +
            '<span aria-hidden="true">×</span>' +
            '<div><b>' + money(SUB_PRICE) + '</b><small>por mês</small></div>' +
            '<span aria-hidden="true">=</span>' +
            '<div class="qz-math-total"><b>' + money(subs * SUB_PRICE) + '</b><small>todo mês</small></div>' +
          '</div>' +
          '<p class="qz-sub">Só isso: <strong>' + brl.format(subs) + ' pessoas</strong> pagando uma assinatura de ' + money(SUB_PRICE) + '. ' +
          'As lojas de aplicativos dão acesso a usuários do Brasil e do mundo inteiro, e você precisaria de apenas ' + brl.format(subs) + ' deles.</p>' +
          '<p class="qz-note">Simulação ilustrativa, em valores brutos, antes das taxas das lojas e de impostos. Não é promessa de ganhos.</p>';
      }
    },
    {
      type: "q", key: "assina",
      title: "Você paga, ou já pagou, alguma assinatura de aplicativo?",
      sub: "Streaming, música, academia, dieta, armazenamento, jogos…",
      options: [
        { v: "varias", label: "Sim, várias" },
        { v: "poucas", label: "Sim, uma ou duas" },
        { v: "nao", label: "Não, mas conheço muita gente que paga" }
      ]
    },
    {
      type: "info", name: "lado",
      render: function (a) {
        var you = a.assina === "nao"
          ? "Quem paga nunca pensa em quem recebe."
          : "Hoje, você está do lado de quem paga.";
        return '' +
          '<p class="qz-eyebrow">Repare em uma coisa</p>' +
          '<h2 class="qz-title" tabindex="-1">Todo mês, esse dinheiro cai na conta de <span class="gold-text">quem criou o aplicativo</span>.</h2>' +
          '<div class="qz-sides">' +
            '<div class="qz-side"><svg aria-hidden="true"><use href="#i-phone"/></svg><b>Quem paga</b><small>O valor sai do cartão automaticamente, todo mês, sem pensar.</small></div>' +
            '<div class="qz-side is-gold"><svg aria-hidden="true"><use href="#i-coin"/></svg><b>Quem cria</b><small>Recebe todo mês, sem precisar vender de novo para o mesmo cliente.</small></div>' +
          '</div>' +
          '<p class="qz-sub">' + you + ' No final deste teste, você vai ver o caminho para passar para o outro lado.</p>';
      }
    },
    {
      type: "q", key: "ideia",
      title: "Você já teve uma ideia de app, jogo ou negócio digital que nunca saiu do papel?",
      options: [
        { v: "varias", label: "Sim, várias vezes" },
        { v: "uma", label: "Sim, tenho uma em especial" },
        { v: "quero", label: "Ainda não, mas quero ter a minha" },
        { v: "modelo", label: "Prefiro começar por um modelo que já funciona" }
      ]
    },
    {
      type: "q", key: "obstaculo",
      title: "O que mais te impediu de criar o seu aplicativo até hoje?",
      options: Object.keys(OBSTACLES).map(function (k) { return { v: k, label: OBSTACLES[k].label }; })
    },
    {
      type: "info", name: "obstaculo",
      render: function (a) {
        var o = OBSTACLES[a.obstaculo] || OBSTACLES.comecar;
        var intro = a.ideia === "varias" || a.ideia === "uma"
          ? "Ideia você já tem. E o motivo que te travou tem solução."
          : "Boa notícia: esse obstáculo tem solução.";
        return '' +
          '<p class="qz-eyebrow">' + intro + '</p>' +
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
          '<h2 class="qz-title" tabindex="-1">Você <span class="gold-text">não precisa ser influenciador</span> para divulgar o seu app.</h2>' +
          '<p class="qz-sub">Um aplicativo pode crescer com anúncios e com vídeos curtos publicados por outras pessoas: clipadores e criadores UGC no TikTok, Reels e Shorts.</p>' +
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
      type: "q", key: "motivo",
      title: function (a) { return "Imagine o seu app faturando " + money(goalOf(a)) + " por mês. O que mudaria primeiro na sua vida?"; },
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
      title: "Se você tivesse um passo a passo do zero até o seu app publicado na App Store e no Google Play, começaria agora?",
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

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || null; } catch (e) { return null; }
  }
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
    var done = load();
    var html = '' +
      '<img class="qz-crest" src="assets/img/brasao-leao.webp" alt="" width="372" height="380">' +
      '<p class="qz-eyebrow">Teste gratuito · leva 1 minuto</p>' +
      '<h1 class="qz-title qz-title-xl">Você tem perfil para lançar o seu <span class="gold-text">próprio aplicativo</span>?</h1>' +
      '<p class="qz-sub">Responda ' + TOTAL_Q + ' perguntas rápidas e descubra o seu perfil de criador digital, quantos assinantes você precisaria para alcançar a sua meta de renda e qual o caminho mais curto para tirar o seu app do papel.</p>' +
      '<ul class="qz-perks">' +
        '<li><svg aria-hidden="true"><use href="#i-crown"/></svg>Seu perfil de criador</li>' +
        '<li><svg aria-hidden="true"><use href="#i-users"/></svg>Sua meta em assinantes</li>' +
        '<li><svg aria-hidden="true"><use href="#i-trend"/></svg>Seu plano em 5 etapas</li>' +
      '</ul>' +
      '<button class="btn btn-gold btn-lg btn-shine qz-cta" type="button" data-start>Começar o teste <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></button>' +
      '<p class="qz-micro"><svg aria-hidden="true"><use href="#i-lock"/></svg>Sem cadastro · resultado na hora</p>' +
      (done ? '<a class="qz-skip" href="' + offerUrl() + '">Já fiz o teste: ir para a apresentação</a>' : '');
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
    var items = ["Perfil de criador", "Meta de renda", "Obstáculos e soluções", "Plano recomendado"];
    var html = '' +
      '<div class="qz-loader" aria-hidden="true"><span></span></div>' +
      '<h2 class="qz-title" tabindex="-1">Analisando as suas respostas…</h2>' +
      '<ul class="qz-checks">' + items.map(function (t) {
        return '<li><span class="qz-tick"><svg aria-hidden="true"><use href="#i-check"/></svg></span>' + t + '</li>';
      }).join('') + '</ul>';
    var wrap = show(html, true);
    var lis = wrap.querySelectorAll(".qz-checks li");
    var delay = reduceMotion ? 150 : 750;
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
    s += { varias: 3, uma: 3, quero: 1, modelo: 2 }[a.ideia] || 0;
    return Math.min(s, 98);
  }

  function renderResult() {
    var a = answers;
    var profile = PROFILES[a.momento] || PROFILES.busca;
    var goal = goalOf(a);
    var subs = subsFor(goal);
    var obstacle = OBSTACLES[a.obstaculo] || OBSTACLES.comecar;
    var motive = MOTIVES[a.motivo] || MOTIVES.liberdade;
    var time = TIME_LABEL[a.tempo] || "1 hora";
    var pct = score(a);

    save({ answers: a, at: Date.now() });
    track("QuizComplete", { perfil: a.momento, meta: goal, obstaculo: a.obstaculo, decisao: a.decisao });

    var budgetNote = a.decisao === "orcamento"
      ? '<p class="qz-budget"><svg aria-hidden="true"><use href="#i-coin"/></svg><span>Você disse que começaria se coubesse no orçamento. A inscrição custa <strong>menos que um hambúrguer por mês</strong>, em até 12 vezes.</span></p>'
      : '';

    var html = '' +
      '<p class="qz-eyebrow">Resultado do teste</p>' +
      '<p class="qz-profile-label">Seu perfil:</p>' +
      '<h2 class="qz-title qz-title-xl" tabindex="-1"><span class="gold-text">' + profile.name + '</span></h2>' +
      '<div class="qz-meter">' +
        '<div class="qz-meter-head"><span>Compatibilidade com o modelo de apps por assinatura</span><b data-pct>' + pct + '%</b></div>' +
        '<div class="qz-meter-track"><div class="qz-meter-fill" data-fill style="width:' + (reduceMotion ? pct : 0) + '%"></div></div>' +
      '</div>' +
      '<p class="qz-sub">' + profile.text + '</p>' +

      '<div class="qz-cards">' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-trend"/></svg></span><small>Sua meta</small>' +
          '<b>' + money(goal) + '/mês = ' + brl.format(subs) + ' assinantes</b>' +
          '<p>Com uma assinatura de ' + money(SUB_PRICE) + ' por mês.</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-shield"/></svg></span><small>Seu obstáculo</small>' +
          '<b>“' + obstacle.label + '”</b>' +
          '<p>' + obstacle.title + '</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-heart"/></svg></span><small>Seu motivo</small>' +
          '<b>Você quer ' + motive + '.</b>' +
          '<p>Assinatura é receita recorrente: o mesmo cliente paga todo mês.</p></div>' +
        '<div class="qz-card-item"><span class="qz-ic"><svg aria-hidden="true"><use href="#i-clock"/></svg></span><small>Seu ritmo</small>' +
          '<b>' + time.charAt(0).toUpperCase() + time.slice(1) + ' por dia</b>' +
          '<p>Aulas on-line para avançar no seu ritmo, uma etapa de cada vez.</p></div>' +
      '</div>' +

      '<h3 class="qz-h3">Seu plano em 5 etapas</h3>' +
      '<ol class="qz-plan">' + PLAN.map(function (p, i) {
        return '<li><span class="qz-plan-n">' + (i + 1) + '</span><span class="qz-plan-ic"><svg aria-hidden="true"><use href="#' + p.icon + '"/></svg></span>' +
          '<div><b>' + p.title + '</b><p>' + p.text + '</p></div></li>';
      }).join('') + '</ol>' +

      '<div class="qz-next">' +
        '<p class="qz-eyebrow">Seu próximo passo</p>' +
        '<p class="qz-next-text">Preparamos uma apresentação que mostra o treinamento completo que leva você por essas 5 etapas, do zero ao app publicado e divulgado. <strong>Assista com atenção até o final.</strong></p>' +
        budgetNote +
        '<a class="btn btn-gold btn-xl btn-shine qz-cta" href="' + offerUrl() + '" data-go>' +
          '<svg class="qz-play" aria-hidden="true"><use href="#i-play"/></svg>Assistir à apresentação <svg class="arrow" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
        '<p class="qz-micro">Quem não começa continua do lado de quem paga a assinatura.</p>' +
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
      track("QuizCTA", { perfil: a.momento });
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
