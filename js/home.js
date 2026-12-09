(function () {
  const R = window.R2;
  if (!R) return;
  const data = R.data;
  const camp = data.campeonatos.find(function (item) { return item.exemplo === false; }) || data.campeonatos[0];

  const facts = document.getElementById("fatos");
  if (facts && camp && !facts.childElementCount) {
    const itens = [
      ["Data", camp.dataLonga],
      ["Cidade", camp.cidade],
      ["Local", camp.local],
      ["Início", camp.inicio],
      ["Inscrições", camp.inscricoes],
      ["Valor", R.taxa() + " por dupla"]
    ];
    facts.innerHTML = itens.map(function (item) {
      return '<article class="fact"><small>' + R.esc(item[0]) + '</small><strong>' + R.esc(item[1]) + '</strong></article>';
    }).join("");
  }

  const cats = document.getElementById("categorias");
  if (cats && camp && !cats.childElementCount) {
    cats.innerHTML = R.cfg.categorias.map(function (cat) {
      const rest = R.restantes(camp.id, cat.id);
      const cheia = rest <= 0;
      const vaga = cheia
        ? '<span class="badge badge-full">Esgotada · exemplo</span>'
        : '<span>' + rest + (rest === 1 ? ' restante' : ' restantes') + ' · exemplo</span>';
      return '<a class="cat-card" href="inscricao.html?campeonato=' + R.esc(camp.id) + '&categoria=' + R.esc(cat.id) + '">' +
        '<h3>' + R.esc(cat.nome) + '</h3>' +
        '<p>' + R.esc(cat.descricao) + ' · ' + cat.vagas + ' vagas</p>' +
        '<p>' + vaga + '</p>' +
      '</a>';
    }).join("");
  }

  const hoje = document.getElementById("hoje");
  if (hoje && !hoje.childElementCount) {
    hoje.innerHTML = data.comoFuncionaHoje.map(function (texto, index) {
      const linha = texto.replace("{taxa}", R.taxa());
      return '<li><span class="num">' + (index + 1) + '</span><span>' + R.esc(linha) + '</span></li>';
    }).join("");
  }

  const proposta = document.getElementById("proposta");
  if (proposta && !proposta.childElementCount) {
    proposta.innerHTML = data.proposta.map(function (texto, index) {
      return '<li><span class="num">' + (index + 1) + '</span><span>' + R.esc(texto) + '</span></li>';
    }).join("");
  }

  const sobre = document.getElementById("sobre");
  if (sobre && !sobre.childElementCount) {
    sobre.innerHTML = data.sobre.map(function (paragrafo) {
      return '<p>' + R.esc(paragrafo) + '</p>';
    }).join("");
  }

  const historico = document.getElementById("historico");
  if (historico && !historico.childElementCount) {
    historico.innerHTML = data.historico.map(function (item) {
      const links = (item.links || []).map(function (link) {
        return ' · <a href="' + R.esc(link.href) + '" target="_blank" rel="noopener noreferrer">' + R.esc(link.rotulo) + '</a>';
      }).join("");
      return '<article class="time-card">' +
        '<header class="badge-row">' + (item.exemplo ? '<span class="badge badge-exemplo">Exemplo</span>' : '') + '</header>' +
        '<h3>' + R.esc(item.titulo) + '</h3>' +
        '<p>' + R.esc(item.texto) + '</p>' +
        '<p class="source">Fonte: ' + R.esc(item.fonte) + links + '</p>' +
      '</article>';
    }).join("");
  }

  const galeria = document.getElementById("galeria");

  function renderDialog(index) {
    const dialog = document.getElementById("lightbox");
    const dialogBody = document.getElementById("lightbox-body");
    const dialogCap = document.getElementById("lightbox-caption");
    const item = data.galeria[index];
    if (!item || !dialog || !dialogBody || !dialogCap) return;
    window.__r2GalleryIndex = index;
    if (item.tipo === "video") {
      dialogBody.innerHTML = '<video controls playsinline poster="' + R.esc(item.poster) + '" src="' + R.esc(item.src) + '"></video>';
    } else if (item.tipo === "imagem") {
      dialogBody.innerHTML = '<img src="' + R.esc(item.src) + '" alt="' + R.esc(item.alt) + '" width="1080" height="1440">';
    } else {
      dialogBody.innerHTML = '<div class="shot-placeholder" role="img" aria-label="' + R.esc(item.alt) + '"></div>';
    }
    dialogCap.textContent = item.legenda + " — " + item.fonte;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
  }

  if (galeria && !galeria.childElementCount) {
    galeria.innerHTML = data.galeria.map(function (item, index) {
      const media = item.tipo === "placeholder"
        ? '<span class="shot-placeholder"></span>'
        : '<img src="' + R.esc(item.thumb || (item.tipo === "video" ? item.poster : item.src)) + '" alt="' + R.esc(item.alt) + '" width="640" height="853">';
      const badge = item.exemplo ? '<span class="badge badge-exemplo">Exemplo</span> ' : '';
      return '<button type="button" class="shot" data-index="' + index + '">' +
        media +
        '<span class="cap">' + badge + R.esc(item.legenda) + '</span>' +
      '</button>';
    }).join("");

    galeria.addEventListener("click", function (event) {
      const button = event.target.closest(".shot");
      if (!button) return;
      renderDialog(Number(button.dataset.index));
    });
  }

  const dialog = document.getElementById("lightbox");
  if (dialog && !dialog.dataset.bound) {
    dialog.dataset.bound = "1";
    document.getElementById("lightbox-prev").addEventListener("click", function () {
      const current = window.__r2GalleryIndex || 0;
      renderDialog((current - 1 + data.galeria.length) % data.galeria.length);
    });
    document.getElementById("lightbox-next").addEventListener("click", function () {
      const current = window.__r2GalleryIndex || 0;
      renderDialog((current + 1) % data.galeria.length);
    });
    document.getElementById("lightbox-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("close", function () {
      const video = dialog.querySelector("video");
      if (video) { video.pause(); video.removeAttribute("src"); video.load(); }
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  const sponsors = document.getElementById("patrocinadores");
  if (sponsors && !sponsors.childElementCount) {
    sponsors.innerHTML = data.patrocinadores.map(function (item) {
      const initials = item.nome.split(" ").slice(0, 2).map(function (word) { return word[0]; }).join("");
      return '<article class="sponsor">' +
        '<span class="badge badge-exemplo">Exemplo</span>' +
        '<span class="monogram" aria-hidden="true">' + R.esc(initials) + '</span>' +
        '<strong>' + R.esc(item.nome) + '</strong>' +
        '<span>' + R.esc(item.segmento) + '</span>' +
      '</article>';
    }).join("");
  }

  const cta = document.getElementById("cta-fixo");
  if (cta && camp) {
    cta.href = "inscricao.html?campeonato=" + camp.id;
    cta.textContent = "Inscrever dupla · " + R.taxa();
  }

  const story = document.getElementById("story");
  const frames = data.stories || [];
  if (story && frames.length && !story.dataset.bound) {
    story.dataset.bound = "1";
    let index = 0;
    const clips = story.querySelectorAll("video.story-media");
    const kicker = document.getElementById("story-kicker");
    const play = document.getElementById("story-play");
    const count = document.getElementById("story-count");
    const tags = document.getElementById("story-tags");
    const bars = document.querySelectorAll("#story-bars span");

    function show(next) {
      index = (next + frames.length) % frames.length;
      const frame = frames[index];
      clips.forEach(function (clip, clipIndex) {
        const on = clipIndex === index;
        clip.classList.toggle("is-on", on);
        if (!on) clip.pause();
      });
      kicker.textContent = frame.kicker;
      play.textContent = frame.acao;
      count.textContent = (index + 1) + " de " + frames.length;
      if (tags) tags.hidden = index !== 0;
      bars.forEach(function (bar, barIndex) { bar.classList.toggle("is-on", barIndex === index); });
      if (window.R2Quadro) window.R2Quadro.sync();
    }

    document.getElementById("story-prev").addEventListener("click", function () { show(index - 1); });
    document.getElementById("story-next").addEventListener("click", function () { show(index + 1); });
    play.addEventListener("click", function () {
      clips.forEach(function (clip) { clip.pause(); });
      openFrame(frames[index]);
    });

    if (!R.reducedMotion() && window.matchMedia("(min-width: 960px)").matches) {
      let raf = 0;
      window.addEventListener("scroll", function () {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = 0;
          const shift = Math.max(-18, Math.min(18, story.getBoundingClientRect().top * -0.035));
          const current = story.querySelector("video.story-media.is-on");
          if (current) current.style.transform = "translate3d(0," + shift.toFixed(2) + "px,0) scale(1.06)";
        });
      }, { passive: true });
    }
  }

  function openFrame(frame) {
    const dialog = document.getElementById("player");
    const video = document.getElementById("player-video");
    const still = document.getElementById("player-still");
    if (!dialog || !video || !still) return;
    document.getElementById("player-title").textContent = frame.legenda;
    document.getElementById("player-note").textContent = frame.fonte;
    if (frame.tipo === "video") {
      still.hidden = true;
      still.removeAttribute("src");
      video.hidden = false;
      video.controls = true;
      video.muted = false;
      video.defaultMuted = false;
      video.removeAttribute("muted");
      video.poster = frame.poster;
      video.preload = "metadata";
      video.src = frame.src;
    } else {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.hidden = true;
      still.hidden = false;
      still.src = frame.src;
      still.alt = frame.alt;
    }
    if (!dialog.open) dialog.showModal();
    document.getElementById("player-close").focus();
  }

  const player = document.getElementById("player");
  if (player && !player.dataset.bound) {
    player.dataset.bound = "1";
    const video = document.getElementById("player-video");
    function shut() {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      if (player.open) player.close();
    }
    document.getElementById("player-close").addEventListener("click", shut);
    player.addEventListener("close", function () {
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      if (window.R2Quadro) window.R2Quadro.sync();
    });
    player.addEventListener("click", function (event) {
      if (event.target === player) shut();
    });
  }

  if (R.reveal) R.reveal();
})();
