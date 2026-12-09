(function () {
  const cfg = window.R2_CONFIG;
  const data = window.R2_DATA;
  const VAGAS_KEY = "r2-demo-vagas-v1";
  const INSC_KEY = "r2-demo-inscricoes-v1";
  const memory = {};

  function storageGet(key) {
    try {
      return sessionStorage.getItem(key);
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    }
  }

  function storageSet(key, value) {
    memory[key] = value;
    try {
      sessionStorage.setItem(key, value);
    } catch (err) {
      /* sessão indisponível: fica só na memória da aba */
    }
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function taxa() {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cfg.taxaCentavos / 100);
  }

  function categoria(id) {
    return cfg.categorias.find(function (cat) { return cat.id === id; }) || null;
  }

  function campeonato(id) {
    return data.campeonatos.find(function (camp) { return camp.id === id; }) || null;
  }

  function defaultVagas() {
    const map = {};
    data.campeonatos.forEach(function (camp) {
      map[camp.id] = {};
      const exemplo = camp.vagasRestantesExemplo || {};
      cfg.categorias.forEach(function (cat) {
        map[camp.id][cat.id] = Object.prototype.hasOwnProperty.call(exemplo, cat.id) ? exemplo[cat.id] : cat.vagas;
      });
    });
    return map;
  }

  function readVagas() {
    const raw = storageGet(VAGAS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      } catch (err) {
        /* recria */
      }
    }
    const map = defaultVagas();
    storageSet(VAGAS_KEY, JSON.stringify(map));
    return map;
  }

  function restantes(campId, catId) {
    const map = readVagas();
    if (!map[campId] || typeof map[campId][catId] !== "number") {
      const fresh = defaultVagas();
      if (!fresh[campId]) return 0;
      map[campId] = fresh[campId];
      storageSet(VAGAS_KEY, JSON.stringify(map));
    }
    return map[campId][catId];
  }

  function consumir(campId, catId) {
    const map = readVagas();
    if (!map[campId]) map[campId] = {};
    if (map[campId][catId] > 0) map[campId][catId] -= 1;
    storageSet(VAGAS_KEY, JSON.stringify(map));
  }

  function resetVagas() {
    storageSet(VAGAS_KEY, JSON.stringify(defaultVagas()));
    storageSet(INSC_KEY, "[]");
  }

  function inscricoes() {
    const raw = storageGet(INSC_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function salvarInscricao(item) {
    const list = inscricoes();
    list.push(item);
    storageSet(INSC_KEY, JSON.stringify(list));
  }

  function duplaOcupada(campId, catId, duplaId) {
    return inscricoes().some(function (item) {
      return item.campeonatoId === campId && item.categoriaId === catId && item.duplaId === duplaId;
    });
  }

  function duplas(camp, catId) {
    const fonte = camp && camp.exemplo ? data.rankingExemplo : data.ranking;
    return (fonte && fonte[catId]) || [];
  }

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function reveal() {
    const nodes = document.querySelectorAll(".reveal:not(.is-ready)");
    if (!nodes.length) return;
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-in", "is-ready"); });
      return;
    }
    if (!window.__r2io) {
      window.__r2io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          window.__r2io.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    nodes.forEach(function (node) {
      node.classList.add("is-ready");
      window.__r2io.observe(node);
    });
  }

  function setupNav() {
    const page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.dataset.nav === page) link.setAttribute("aria-current", "page");
    });
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.getElementById("menu");
    if (!toggle || !menu) return;

    function close() {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });
  }

  window.R2 = {
    esc: esc,
    taxa: taxa,
    categoria: categoria,
    campeonato: campeonato,
    restantes: restantes,
    consumir: consumir,
    resetVagas: resetVagas,
    inscricoes: inscricoes,
    salvarInscricao: salvarInscricao,
    duplaOcupada: duplaOcupada,
    duplas: duplas,
    reducedMotion: reducedMotion,
    reveal: reveal,
    cfg: cfg,
    data: data
  };

  document.documentElement.classList.add("js");
  setupNav();
  reveal();
})();
