(function () {
  const R = window.R2;
  const mount = document.getElementById("lista-campeonatos");
  if (!R || !mount) return;

  function card(camp) {
    const linhas = R.cfg.categorias.map(function (cat) {
      if (camp.status === "encerradas") {
        return '<li><span>' + R.esc(cat.nome) + '</span><b>' + cat.vagas + ' vagas</b></li>';
      }
      const rest = R.restantes(camp.id, cat.id);
      const estado = rest <= 0
        ? '<b><span class="badge badge-full">Esgotada</span> <span class="badge badge-exemplo">Exemplo</span></b>'
        : '<b>' + cat.vagas + ' vagas · ' + rest + (rest === 1 ? ' restante' : ' restantes') + ' <span class="badge badge-exemplo">Exemplo</span></b>';
      return '<li><span>' + R.esc(cat.nome) + '</span>' + estado + '</li>';
    }).join("");

    const statusBadge = camp.status === "abertas"
      ? '<span class="badge badge-open">Abertas</span>'
      : '<span class="badge badge-closed">Encerradas</span>';
    const exemplo = camp.exemplo ? '<span class="badge badge-exemplo">Exemplo</span>' : '';
    const cta = camp.status === "abertas"
      ? '<a class="btn btn-primary" href="inscricao.html?campeonato=' + R.esc(camp.id) + '">Inscrever dupla</a>'
      : '<button class="btn btn-ghost" type="button" disabled>Inscrições encerradas</button>';

    return '<article class="event-card">' +
      '<header>' +
        '<div class="badge-row">' + exemplo + statusBadge + '</div>' +
        '<p class="kicker tight">' + R.esc(camp.dataCurta) + '</p>' +
        '<h2>' + R.esc(camp.nome) + '</h2>' +
        '<p>' + R.esc(camp.local) + ' · ' + R.esc(camp.cidade) + '</p>' +
      '</header>' +
      '<p>' + R.esc(camp.resumo) + '</p>' +
      '<p class="fine">Início ' + R.esc(camp.inicio) + ' · ' + R.esc(camp.inscricoes) + ' · ' + R.esc(R.taxa()) + ' por dupla</p>' +
      '<ul class="cat-lines">' + linhas + '</ul>' +
      '<div class="row-actions">' + cta + '</div>' +
    '</article>';
  }

  function render() {
    mount.innerHTML = R.data.campeonatos.map(card).join("");
  }

  render();

  document.getElementById("reset-vagas")?.addEventListener("click", function () {
    R.resetVagas();
    render();
  });
})();
