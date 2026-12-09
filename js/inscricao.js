(function () {
  const R = window.R2;
  const root = document.getElementById("fluxo");
  if (!R || !root) return;

  const steps = [
    { id: "campeonato", rotulo: "Campeonato" },
    { id: "categoria", rotulo: "Categoria" },
    { id: "dupla", rotulo: "Dupla" },
    { id: "atletas", rotulo: "Atletas" },
    { id: "pagamento", rotulo: "Pix" },
    { id: "confirmado", rotulo: "Pronto" }
  ];

  function blank() {
    return { nome: "", apelido: "", nascimento: "", cidade: "", whatsapp: "", instagram: "" };
  }

  const params = new URLSearchParams(location.search);
  const state = {
    step: "campeonato",
    campeonatoId: "",
    categoriaId: "",
    duplaId: "",
    busca: "",
    atleta1: blank(),
    atleta2: blank(),
    reservaOn: false,
    reserva: blank(),
    reservasSugeridas: [],
    gateway: R.cfg.gatewayPadrao,
    numero: "",
    pix: "",
    lgpdOk: false,
    honeypotTrip: false,
    pagando: false,
    payToken: 0,
    errors: {}
  };

  const pedidoCamp = params.get("campeonato");
  const pedidoCat = params.get("categoria");
  if (pedidoCamp && R.campeonato(pedidoCamp)) {
    state.campeonatoId = pedidoCamp;
    state.step = R.campeonato(pedidoCamp).status === "encerradas" ? "encerrado" : "categoria";
  }
  if (pedidoCat && R.categoria(pedidoCat)) state.categoriaId = pedidoCat;

  function camp() { return R.campeonato(state.campeonatoId); }
  function cat() { return R.categoria(state.categoriaId); }
  function lista() {
    const atual = camp();
    if (!atual || !state.categoriaId) return [];
    return R.duplas(atual, state.categoriaId);
  }
  function dupla() {
    return lista().find(function (item) { return item.id === state.duplaId; }) || null;
  }

  function norm(value) {
    return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function syncUrl() {
    if (state.step === "confirmado" || state.step === "pagamento") return;
    const query = new URLSearchParams();
    if (state.campeonatoId) query.set("campeonato", state.campeonatoId);
    if (state.categoriaId && state.step !== "campeonato") query.set("categoria", state.categoriaId);
    const qs = query.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }

  function novoNumero() {
    const n = String(Math.floor(1000 + Math.random() * 9000));
    return "R2-2026-" + n;
  }

  function montarPix() {
    const gateway = R.cfg.gateways.find(function (item) { return item.id === state.gateway; });
    return [
      "DEMO-R2-SEM-COBRANCA",
      gateway ? gateway.id : "demo",
      state.numero || "SEM-NUMERO",
      state.campeonatoId,
      state.categoriaId,
      String(R.cfg.taxaCentavos)
    ].join("|");
  }

  function parseData(value) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return null;
    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    return date;
  }

  function validarPessoa(pessoa, prefixo, obrigatorio) {
    const errors = {};
    if (!obrigatorio) {
      const algum = Object.keys(pessoa).some(function (key) { return String(pessoa[key] || "").trim(); });
      if (!algum) return errors;
    }
    if (String(pessoa.nome).trim().length < 3) errors[prefixo + "-nome"] = "Informe o nome e o sobrenome.";
    if (String(pessoa.apelido).trim().length < 2) errors[prefixo + "-apelido"] = "Informe o apelido. Sem apelido? Use o primeiro nome.";
    const dataNasc = parseData(pessoa.nascimento);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    if (!dataNasc) errors[prefixo + "-nascimento"] = "Use a data no formato DD/MM/AAAA.";
    else if (dataNasc > hoje || dataNasc.getFullYear() < 1960) errors[prefixo + "-nascimento"] = "Confira a data de nascimento.";
    else {
      const limite = new Date(hoje);
      limite.setFullYear(limite.getFullYear() - 4);
      if (dataNasc > limite) errors[prefixo + "-nascimento"] = "Confira a data de nascimento.";
    }
    if (String(pessoa.cidade).trim().length < 2) errors[prefixo + "-cidade"] = "Informe a cidade.";
    const fone = String(pessoa.whatsapp || "").replace(/\D/g, "");
    if (fone && (fone.length < 10 || fone.length > 11)) errors[prefixo + "-whatsapp"] = "WhatsApp: use DDD e número, ou deixe em branco.";
    if (pessoa.instagram && /\s/.test(pessoa.instagram)) errors[prefixo + "-instagram"] = "Instagram sem espaços, ou deixe em branco.";
    return errors;
  }

  function maskData(value) {
    const digits = String(value).replace(/\D/g, "").slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return digits.slice(0, 2) + "/" + digits.slice(2);
    return digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
  }

  function maskFone(value) {
    const digits = String(value).replace(/\D/g, "").slice(0, 11);
    if (!digits) return "";
    if (digits.length < 3) return "(" + digits;
    if (digits.length < 7) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
    if (digits.length <= 10) return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
  }

  function aplicarDupla(item) {
    state.duplaId = item.id;
    state.atleta1 = blank();
    state.atleta2 = blank();
    state.reserva = blank();
    state.reservaOn = false;
    state.atleta1.apelido = item.atleta1;
    state.atleta2.apelido = item.atleta2;
    state.atleta1.cidade = item.cidades[0] || "";
    state.atleta2.cidade = item.cidades[1] || item.cidades[0] || "";
    state.reservasSugeridas = item.reservas || [];
  }

  function ocupada(item) {
    return item.jaInscrita || R.duplaOcupada(state.campeonatoId, state.categoriaId, item.id);
  }

  function drawQr(canvas, seed) {
    const n = 29;
    const size = canvas.width;
    const cell = size / n;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#faf9f3";
    ctx.fillRect(0, 0, size, size);
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i += 1) hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
    function bit(x, y) {
      const v = Math.imul(hash ^ (x * 374761393) ^ (y * 668265263), 1274126177);
      return (v >>> 0) % 3 !== 0;
    }
    function finder(x0, y0) {
      for (let y = 0; y < 7; y += 1) {
        for (let x = 0; x < 7; x += 1) {
          const edge = x === 0 || y === 0 || x === 6 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
          ctx.fillStyle = edge ? "#07090c" : "#faf9f3";
          ctx.fillRect((x0 + x) * cell, (y0 + y) * cell, cell + 0.5, cell + 0.5);
        }
      }
    }
    ctx.fillStyle = "#07090c";
    for (let y = 0; y < n; y += 1) {
      for (let x = 0; x < n; x += 1) {
        const canto = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
        if (canto) continue;
        if (x > 10 && x < 18 && y > 11 && y < 18) continue;
        if (bit(x, y)) ctx.fillRect(x * cell, y * cell, cell + 0.4, cell + 0.4);
      }
    }
    finder(0, 0);
    finder(n - 7, 0);
    finder(0, n - 7);
  }

  function pessoaFields(prefixo, errors) {
    function field(id, label, extra) {
      const message = errors[id] ? '<p class="err" id="' + id + '-err">' + R.esc(errors[id]) + '</p>' : "";
      return '<div class="field"><label for="' + id + '">' + label + '</label>' +
        '<input id="' + id + '" name="' + id + '" ' + (extra || "") +
        (errors[id] ? ' aria-invalid="true" aria-describedby="' + id + '-err"' : "") + '>' +
        message + '</div>';
    }
    return field(prefixo + "-nome", "Nome e sobrenome", 'autocomplete="name" required maxlength="80"') +
      field(prefixo + "-apelido", "Apelido no circuito", 'autocomplete="nickname" required maxlength="40"') +
      '<p class="hint">Sem apelido? Use o primeiro nome.</p>' +
      field(prefixo + "-nascimento", "Nascimento", 'inputmode="numeric" placeholder="DD/MM/AAAA" autocomplete="bday" required maxlength="10"') +
      field(prefixo + "-cidade", "Cidade", 'list="cidades-r2" autocomplete="address-level2" required maxlength="80"') +
      field(prefixo + "-whatsapp", "WhatsApp (opcional)", 'inputmode="tel" autocomplete="tel" placeholder="(73) 99999-9999" maxlength="16"') +
      '<p class="hint">Com DDD. No site atual, é por ele que a R2 fala com a dupla. Aqui pode ficar em branco.</p>' +
      field(prefixo + "-instagram", "Instagram (opcional)", 'autocapitalize="off" autocomplete="off" placeholder="@usuario" maxlength="40"');
  }

  function stepper() {
    const index = steps.findIndex(function (item) { return item.id === state.step; });
    return '<ol class="stepper">' + steps.map(function (item, itemIndex) {
      const current = item.id === state.step ? ' aria-current="step"' : "";
      const disabled = itemIndex > index || state.step === "confirmado" && item.id !== "confirmado" ? " disabled" : "";
      return '<li><button type="button" data-goto="' + item.id + '"' + current + disabled + '>' + (itemIndex + 1) + ' ' + item.rotulo + '</button></li>';
    }).join("") + "</ol>";
  }

  function renderCampeonato() {
    const cards = R.data.campeonatos.map(function (item) {
      const sel = item.id === state.campeonatoId ? ' aria-pressed="true"' : ' aria-pressed="false"';
      const badges = (item.exemplo ? '<span class="badge badge-exemplo">Exemplo</span> ' : "") +
        (item.status === "abertas" ? '<span class="badge badge-open">Abertas</span>' : '<span class="badge badge-closed">Encerradas</span>');
      return '<button type="button" class="choice" data-camp="' + R.esc(item.id) + '"' + sel + (item.status === "encerradas" ? " disabled" : "") + '>' +
        '<span class="badge-row">' + badges + '</span>' +
        '<h3>' + R.esc(item.nome) + '</h3>' +
        '<p class="fine">' + R.esc(item.dataLonga) + ' · ' + R.esc(item.local) + ' · ' + R.esc(item.cidade) + '</p>' +
        '<p class="fine">' + R.esc(item.resumo) + '</p>' +
      '</button>';
    }).join("");
    return '<section class="panel"><h2>Escolha o campeonato</h2><p class="hint">A taxa é ' + R.esc(R.taxa()) + ' por dupla, vinda de js/config.js.</p>' + cards +
      '<div class="row-actions"><button class="btn btn-primary" type="button" id="seguir" ' + (camp() && camp().status === "abertas" ? "" : "disabled") + '>Continuar</button></div></section>';
  }

  function renderCategoria() {
    const atual = camp();
    const cards = R.cfg.categorias.map(function (item) {
      const rest = R.restantes(atual.id, item.id);
      const cheia = rest <= 0;
      const on = item.id === state.categoriaId ? ' aria-pressed="true"' : ' aria-pressed="false"';
      const vagas = cheia
        ? '<span class="badge badge-full">Esgotada</span> <span class="badge badge-exemplo">Exemplo</span>'
        : item.vagas + ' vagas · ' + rest + (rest === 1 ? ' restante' : ' restantes') + ' <span class="badge badge-exemplo">Exemplo</span>';
      return '<button type="button" class="choice" data-cat="' + item.id + '"' + on + (cheia ? " disabled" : "") + '>' +
        '<h3>' + R.esc(item.nome) + '</h3>' +
        '<p class="fine">' + R.esc(item.descricao) + '</p>' +
        '<p class="fine">' + vagas + '</p>' +
      '</button>';
    }).join("");
    const pode = state.categoriaId && R.restantes(atual.id, state.categoriaId) > 0;
    return '<section class="panel"><p class="kicker">' + R.esc(atual.nome) + '</p><h2>Escolha a categoria</h2>' +
      '<p class="hint">O teto de vagas é o real. O quanto ainda resta é exemplo, só nesta demonstração. Categoria esgotada não segue.</p>' +
      cards +
      '<div class="row-actions"><button class="btn btn-ghost" type="button" data-goto="campeonato">Voltar</button>' +
      '<button class="btn btn-primary" type="button" id="seguir"' + (pode ? "" : " disabled") + '>Continuar</button></div></section>';
  }

  function renderDupla() {
    const atual = camp();
    const items = lista().filter(function (item) {
      if (!state.busca) return true;
      return norm(item.rotulo).includes(norm(state.busca));
    });
    const rows = items.map(function (item) {
      const bloqueada = ocupada(item);
      const checked = item.id === state.duplaId ? " checked" : "";
      const tag = bloqueada
        ? '<span class="badge badge-full">Já inscrita' + (item.exemplo || item.jaInscrita ? " · exemplo" : " nesta demonstração") + '</span>'
        : (item.exemplo ? '<span class="badge badge-exemplo">Exemplo</span>' : "");
      return '<label class="pair"><input type="radio" name="dupla" value="' + R.esc(item.id) + '"' + checked + (bloqueada ? " disabled" : "") + '>' +
        '<span><b>' + R.esc(item.rotulo) + '</b>' + (tag ? '<small>' + tag + '</small>' : '') + '</span></label>';
    }).join("");
    const nota = atual.exemplo
      ? "Duplas fictícias, com o selo Exemplo. Servem para demonstrar a busca."
      : R.data.rankingNota;
    const escolhida = dupla();
    return '<section class="panel"><p class="kicker">' + R.esc(cat().nome) + '</p><h2>Sua dupla na lista</h2>' +
      '<p class="hint">' + R.esc(nota) + '</p>' +
      '<label class="sr-only" for="busca-dupla">Buscar dupla</label>' +
      '<input class="search" id="busca-dupla" type="search" placeholder="Buscar por nome ou cidade" maxlength="80">' +
      '<div class="pair-list">' + (rows || '<p class="hint">Nenhuma dupla com esse texto.</p>') + '</div>' +
      '<p class="hint" id="dupla-preview">' + (escolhida ? 'Selecionada: ' + R.esc(escolhida.rotulo) : 'Escolha a sua dupla na lista.') + '</p>' +
      '<div class="row-actions"><button class="btn btn-ghost" type="button" data-goto="categoria">Voltar</button>' +
      '<button class="btn btn-primary" type="button" id="seguir"' + (escolhida && !ocupada(escolhida) ? "" : " disabled") + '>Continuar</button></div></section>';
  }

  function renderAtletas() {
    const item = dupla();
    const sugestao = state.reservasSugeridas.length
      ? '<p class="hint">No ranking, depois da barra: ' + R.esc(state.reservasSugeridas.join(", ")) + '. O reserva é opcional e não muda o valor.</p>'
      : '<p class="hint">Reserva é opcional e não muda o valor.</p>';
    const erros = state.errors;
    const alerta = state.errors.alerta ? '<p class="err" role="alert">' + R.esc(state.errors.alerta) + '</p>' : "";
    const lgpdErro = state.errors["lgpd-ok"] ? '<p class="err" id="lgpd-err">' + R.esc(state.errors["lgpd-ok"]) + '</p>' : "";
    return '<form class="panel" id="form-atletas" novalidate>' +
      '<p class="kicker">' + R.esc(item.rotulo) + '</p>' +
      '<h2>Dados da dupla</h2>' +
      alerta +
      '<aside class="lgpd"><h3>Dados pessoais</h3><p class="hint">Nome, nascimento, cidade, WhatsApp e Instagram são dados pessoais. Nesta demonstração eles ficam só nesta aba do navegador e não são enviados a servidor, banco, Pix ou WhatsApp. Não usamos cookie de rastreamento.</p></aside>' +
      '<p class="hint">Apelido e cidade vieram da lista. O nome completo e a data de nascimento não estão no ranking — preencha.</p>' +
      '<div class="hp"><label for="hp-empresa">Não preencha este campo</label><input id="hp-empresa" name="empresa" type="text" tabindex="-1" autocomplete="off"></div>' +
      '<fieldset class="person"><legend>Você</legend>' + pessoaFields("a", erros) + '</fieldset>' +
      '<fieldset class="person"><legend>Quem joga com você</legend>' + pessoaFields("b", erros) + '</fieldset>' +
      '<label class="checkline"><input type="checkbox" id="reserva-on"' + (state.reservaOn ? " checked" : "") + '> Adicionar reserva</label>' +
      sugestao +
      '<fieldset class="person" id="reserva-fields"' + (state.reservaOn ? "" : " hidden") + '><legend>Reserva</legend>' +
      pessoaFields("r", erros) + '</fieldset>' +
      '<label class="checkline"><input type="checkbox" id="lgpd-ok"' + (state.lgpdOk ? " checked" : "") + (state.errors["lgpd-ok"] ? ' aria-invalid="true" aria-describedby="lgpd-err"' : "") + '> Li o aviso e sei que isto é uma demonstração</label>' +
      lgpdErro +
      '<datalist id="cidades-r2">' + R.data.cidades.map(function (cidade) {
        return '<option value="' + R.esc(cidade) + '"></option>';
      }).join("") + '</datalist>' +
      '<div class="row-actions"><button class="btn btn-ghost" type="button" data-goto="dupla">Voltar</button>' +
      '<button class="btn btn-primary" type="submit">Ir para o Pix</button></div></form>';
  }

  function renderPagamento() {
    const gateway = R.cfg.gateways.find(function (item) { return item.id === state.gateway; }) || R.cfg.gateways[0];
    const botoes = R.cfg.gateways.map(function (item) {
      const on = item.id === state.gateway ? ' aria-pressed="true"' : ' aria-pressed="false"';
      return '<button type="button" class="btn btn-ghost" data-gateway="' + item.id + '"' + on + '>' + R.esc(item.nome) + '</button>';
    }).join("");
    const espera = state.pagando ? '<p class="wait" role="status">Aguardando a confirmação do webhook de demonstração…</p>' : "";
    return '<section class="panel"><p class="badge badge-exemplo">Demonstração · nada é cobrado</p>' +
      '<h2>Pix da dupla</h2>' +
      '<p class="hint">Hoje a R2 confere o comprovante no WhatsApp. Esta etapa mostra o caminho automático. O QR abaixo é um desenho, não um Pix de verdade. O código começa com DEMO-R2-SEM-COBRANCA.</p>' +
      '<div class="pay-grid"><div class="slip">' +
        '<p><strong>' + R.esc(R.taxa()) + '</strong> por dupla</p>' +
        '<div class="qr-wrap"><canvas id="qr" width="290" height="290" aria-label="QR ilustrativo, sem cobrança"></canvas><span class="stamp">DEMO</span></div>' +
        '<label class="sr-only" for="pix-code">Pix copia-e-cola de demonstração</label>' +
        '<textarea class="pix-code" id="pix-code" readonly rows="3"></textarea>' +
        '<button class="btn btn-ghost" type="button" id="copiar">Copiar código</button>' +
        '<p class="fine">Se alguém ler o QR ou o código, não há pagamento. É texto de demonstração.</p>' +
      '</div><div>' +
        '<p class="hint">Gateway que a R2 passaria a usar. A escolha fica em js/config.js.</p>' +
        '<div class="gateway" role="group" aria-label="Gateway de exemplo">' + botoes + '</div>' +
        '<h3 class="block-title gateway-title">' + R.esc(gateway.nome) + '</h3>' +
        '<p>' + R.esc(gateway.texto) + '</p>' +
        espera +
        '<div class="row-actions"><button class="btn btn-ghost" type="button" data-goto="atletas"' + (state.pagando ? " disabled" : "") + '>Voltar</button>' +
        '<button class="btn btn-primary" type="button" id="simular"' + (state.pagando ? " disabled" : "") + '>Simular pagamento</button></div>' +
      '</div></div></section>';
  }

  function linha(titulo, id) {
    return '<div><dt>' + titulo + '</dt><dd id="' + id + '"></dd></div>';
  }

  function renderConfirmado() {
    return '<section class="panel">' +
      '<svg class="check" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M18 33 l10 10 18-20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg>' +
      '<h2 class="ok-title">Pagamento confirmado, vaga garantida</h2>' +
      '<p class="hint">Demonstração concluída. Nenhum Pix foi gerado, nenhum webhook saiu, nenhuma vaga real foi reservada.</p>' +
      '<article class="ticket"><p class="kicker">Número da inscrição</p><p class="numero" id="sum-numero"></p>' +
        '<dl class="summary">' +
          linha("Campeonato", "sum-camp") +
          linha("Quando", "sum-quando") +
          linha("Categoria", "sum-cat") +
          linha("Dupla", "sum-dupla") +
          linha("Atleta 1", "sum-a1") +
          linha("Atleta 2", "sum-a2") +
          linha("Reserva", "sum-reserva") +
          linha("Valor", "sum-valor") +
          linha("Gateway", "sum-gateway") +
          linha("Situação", "sum-situacao") +
        '</dl></article>' +
      '<div class="row-actions"><a class="btn btn-primary" href="inscricao.html">Nova inscrição</a>' +
      '<a class="btn btn-ghost" href="campeonatos.html">Ver campeonatos</a></div></section>';
  }

  function renderEncerrado() {
    const atual = camp();
    return '<section class="panel"><span class="badge badge-closed">Encerradas</span>' +
      '<h2>' + R.esc(atual.nome) + '</h2>' +
      '<p>As inscrições deste campeonato estão encerradas' + (atual.exemplo ? ' (evento de exemplo)' : '') + '.</p>' +
      '<div class="row-actions"><a class="btn btn-primary" href="campeonatos.html">Ver campeonatos</a></div></section>';
  }

  function render() {
    let body = "";
    if (state.step === "encerrado") body = renderEncerrado();
    else if (state.step === "campeonato") body = renderCampeonato();
    else if (state.step === "categoria") body = renderCategoria();
    else if (state.step === "dupla") body = renderDupla();
    else if (state.step === "atletas") body = renderAtletas();
    else if (state.step === "pagamento") body = renderPagamento();
    else body = renderConfirmado();

    const trilha = state.step === "encerrado" ? "" : stepper();
    root.innerHTML = trilha + body;
    hidratar();
    bind();
    if (state.step === "pagamento") {
      const canvas = document.getElementById("qr");
      if (canvas) drawQr(canvas, state.pix);
    }
    const live = document.getElementById("live");
    if (live) {
      const nomes = {
        campeonato: "Escolha o campeonato",
        categoria: "Escolha a categoria",
        dupla: "Escolha a dupla",
        atletas: "Dados dos atletas",
        pagamento: "Pagamento Pix de demonstração",
        confirmado: "Pagamento confirmado, vaga garantida",
        encerrado: "Inscrições encerradas"
      };
      live.textContent = nomes[state.step] || "";
    }
  }

  function limpar(value, max) {
    return String(value || "").replace(/[\u0000-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim().slice(0, max);
  }

  function lerPessoa(prefixo) {
    function val(id, max) {
      const el = document.getElementById(id);
      return limpar(el ? el.value : "", max);
    }
    return {
      nome: val(prefixo + "-nome", 80),
      apelido: val(prefixo + "-apelido", 40),
      nascimento: val(prefixo + "-nascimento", 10),
      cidade: val(prefixo + "-cidade", 80),
      whatsapp: val(prefixo + "-whatsapp", 16),
      instagram: val(prefixo + "-instagram", 40)
    };
  }

  function escrever(id, texto) {
    const el = document.getElementById(id);
    if (el) el.textContent = texto || "";
  }

  function definirValor(id, valor) {
    const el = document.getElementById(id);
    if (el) el.value = valor || "";
  }

  function hidratarPessoa(pessoa, prefixo) {
    definirValor(prefixo + "-nome", pessoa.nome);
    definirValor(prefixo + "-apelido", pessoa.apelido);
    definirValor(prefixo + "-nascimento", pessoa.nascimento);
    definirValor(prefixo + "-cidade", pessoa.cidade);
    definirValor(prefixo + "-whatsapp", pessoa.whatsapp);
    definirValor(prefixo + "-instagram", pessoa.instagram);
  }

  function hidratar() {
    if (state.step === "dupla") definirValor("busca-dupla", state.busca);
    if (state.step === "atletas") {
      hidratarPessoa(state.atleta1, "a");
      hidratarPessoa(state.atleta2, "b");
      hidratarPessoa(state.reserva, "r");
      const lgpd = document.getElementById("lgpd-ok");
      if (lgpd) lgpd.checked = state.lgpdOk;
    }
    if (state.step === "pagamento") definirValor("pix-code", state.pix);
    if (state.step === "confirmado") {
      const item = dupla();
      const gateway = R.cfg.gateways.find(function (g) { return g.id === state.gateway; });
      const reserva = state.reservaOn ? state.reserva.apelido + " · " + state.reserva.cidade : "Sem reserva";
      escrever("sum-numero", state.numero);
      escrever("sum-camp", camp().nome + (camp().exemplo ? " (exemplo)" : ""));
      escrever("sum-quando", camp().dataLonga + " · " + camp().local + " · " + camp().cidade);
      escrever("sum-cat", cat().nome);
      escrever("sum-dupla", item ? item.rotulo : "");
      escrever("sum-a1", state.atleta1.nome + " · " + state.atleta1.apelido + " · " + state.atleta1.cidade);
      escrever("sum-a2", state.atleta2.nome + " · " + state.atleta2.apelido + " · " + state.atleta2.cidade);
      escrever("sum-reserva", reserva);
      escrever("sum-valor", R.taxa() + " · simulado");
      escrever("sum-gateway", (gateway ? gateway.nome : "") + " · demonstração");
      escrever("sum-situacao", "Pagamento confirmado, vaga garantida");
    }
  }

  function ir(step) {
    state.errors = {};
    const order = steps.map(function (item) { return item.id; });
    const from = order.indexOf(state.step);
    const to = order.indexOf(step);
    root.style.setProperty("--step-x", to < from ? "-18px" : "18px");
    state.step = step;
    syncUrl();
    render();
    root.scrollIntoView({ behavior: R.reducedMotion() ? "auto" : "smooth", block: "start" });
  }

  function bind() {
    root.querySelectorAll("[data-goto]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.disabled) return;
        if (document.getElementById("form-atletas")) {
          state.atleta1 = lerPessoa("a");
          state.atleta2 = lerPessoa("b");
          state.reservaOn = Boolean(document.getElementById("reserva-on")?.checked);
          state.lgpdOk = Boolean(document.getElementById("lgpd-ok")?.checked);
          if (state.reservaOn) state.reserva = lerPessoa("r");
        }
        if (state.pagando) state.payToken += 1;
        state.pagando = false;
        const destino = button.dataset.goto;
        if (destino === "atletas") {
          /* mantém o que já estava no estado */
        }
        ir(destino);
      });
    });

    root.querySelectorAll("[data-camp]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.campeonatoId = button.dataset.camp;
        state.categoriaId = "";
        state.duplaId = "";
        render();
      });
    });

    root.querySelectorAll("[data-cat]").forEach(function (button) {
      button.addEventListener("click", function () {
        if (button.disabled) return;
        state.categoriaId = button.dataset.cat;
        state.duplaId = "";
        render();
      });
    });

    const seguir = document.getElementById("seguir");
    seguir?.addEventListener("click", function () {
      if (state.step === "campeonato" && camp() && camp().status === "abertas") ir("categoria");
      else if (state.step === "categoria" && state.categoriaId && R.restantes(state.campeonatoId, state.categoriaId) > 0) ir("dupla");
      else if (state.step === "dupla" && dupla() && !ocupada(dupla())) ir("atletas");
    });

    const busca = document.getElementById("busca-dupla");
    busca?.addEventListener("input", function () {
      state.busca = busca.value;
      const list = root.querySelector(".pair-list");
      if (!list) return;
      const items = lista().filter(function (item) {
        return !state.busca || norm(item.rotulo).includes(norm(state.busca));
      });
      list.innerHTML = items.map(function (item) {
        const bloqueada = ocupada(item);
        const checked = item.id === state.duplaId ? " checked" : "";
        const tag = bloqueada
          ? '<small><span class="badge badge-full">Já inscrita' + (item.jaInscrita ? " · exemplo" : " nesta demonstração") + '</span></small>'
          : (item.exemplo ? '<small><span class="badge badge-exemplo">Exemplo</span></small>' : "");
        return '<label class="pair"><input type="radio" name="dupla" value="' + R.esc(item.id) + '"' + checked + (bloqueada ? " disabled" : "") + '><span><b>' + R.esc(item.rotulo) + '</b>' + tag + '</span></label>';
      }).join("") || '<p class="hint">Nenhuma dupla com esse texto.</p>';
      list.querySelectorAll('input[name="dupla"]').forEach(bindDupla);
      const seguirBtn = document.getElementById("seguir");
      if (seguirBtn) seguirBtn.disabled = !(dupla() && !ocupada(dupla()));
    });

    function bindDupla(input) {
      input.addEventListener("change", function () {
        const item = lista().find(function (row) { return row.id === input.value; });
        if (!item || ocupada(item)) return;
        aplicarDupla(item);
        const preview = document.getElementById("dupla-preview");
        if (preview) preview.textContent = "Selecionada: " + item.rotulo;
        const seguirBtn = document.getElementById("seguir");
        if (seguirBtn) seguirBtn.disabled = false;
      });
    }
    root.querySelectorAll('input[name="dupla"]').forEach(bindDupla);

    const form = document.getElementById("form-atletas");
    form?.addEventListener("input", function (event) {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.id.endsWith("-nascimento")) target.value = maskData(target.value);
      if (target.id.endsWith("-whatsapp")) target.value = maskFone(target.value);
    });
    document.getElementById("reserva-on")?.addEventListener("change", function (event) {
      state.reservaOn = event.target.checked;
      const box = document.getElementById("reserva-fields");
      if (box) box.hidden = !state.reservaOn;
      if (state.reservaOn && !state.reserva.apelido && state.reservasSugeridas[0]) {
        state.reserva.apelido = state.reservasSugeridas[0];
        const apelido = document.getElementById("r-apelido");
        if (apelido && !apelido.value) apelido.value = state.reserva.apelido;
      }
    });
    form?.addEventListener("submit", function (event) {
      event.preventDefault();
      state.atleta1 = lerPessoa("a");
      state.atleta2 = lerPessoa("b");
      state.reservaOn = Boolean(document.getElementById("reserva-on")?.checked);
      state.lgpdOk = Boolean(document.getElementById("lgpd-ok")?.checked);
      state.reserva = state.reservaOn ? lerPessoa("r") : blank();
      const hp = document.getElementById("hp-empresa");
      if (hp && hp.value.trim()) state.honeypotTrip = true;
      state.errors = Object.assign(
        {},
        validarPessoa(state.atleta1, "a", true),
        validarPessoa(state.atleta2, "b", true),
        state.reservaOn ? validarPessoa(state.reserva, "r", true) : {}
      );
      if (state.honeypotTrip) state.errors.alerta = "Não foi possível enviar o formulário.";
      if (!state.lgpdOk) state.errors["lgpd-ok"] = "Confirme o aviso de dados pessoais para continuar.";
      if (Object.keys(state.errors).length) {
        render();
        const first = root.querySelector("[aria-invalid='true']");
        first?.focus();
        return;
      }
      if (!state.numero) state.numero = novoNumero();
      state.pix = montarPix();
      ir("pagamento");
    });

    root.querySelectorAll("[data-gateway]").forEach(function (button) {
      button.addEventListener("click", function () {
        state.gateway = button.dataset.gateway;
        state.pix = montarPix();
        render();
      });
    });

    document.getElementById("copiar")?.addEventListener("click", function () {
      const field = document.getElementById("pix-code");
      const text = state.pix;
      const done = function () {
        const live = document.getElementById("live");
        if (live) live.textContent = "Código de demonstração copiado.";
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          field.focus();
          field.select();
        });
      } else {
        field.focus();
        field.select();
      }
    });

    document.getElementById("simular")?.addEventListener("click", function () {
      if (state.pagando) return;
      if (R.restantes(state.campeonatoId, state.categoriaId) <= 0) return;
      state.pagando = true;
      state.payToken += 1;
      const token = state.payToken;
      render();
      const espera = R.reducedMotion() ? 280 : 1600;
      window.setTimeout(function () {
        if (token !== state.payToken) return;
        R.consumir(state.campeonatoId, state.categoriaId);
        R.salvarInscricao({
          numero: state.numero,
          campeonatoId: state.campeonatoId,
          categoriaId: state.categoriaId,
          duplaId: state.duplaId,
          gateway: state.gateway
        });
        state.pagando = false;
        state.step = "confirmado";
        render();
      }, espera);
    });
  }

  const taxaIntro = document.getElementById("taxa-intro");
  if (taxaIntro) taxaIntro.textContent = R.taxa() + " por dupla";
  render();
})();
