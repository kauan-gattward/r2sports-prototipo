# Protótipo R2 Sports

Proposta de site para a R2 Sports apresentar o circuito, listar campeonatos e inscrever a dupla com Pix automático. Tudo está em português. É um site estático, sem build, para o GitHub Pages.

## Desktop e mobile

Não é o mesmo layout só encolhido.

- **Desktop (a partir de 960px).** Barra no topo, com a marca à esquerda e os links à direita, no espírito da página da etapa no site atual. O quadro da etapa fica grudado à esquerda (stories: vídeo, fotos e o botão Ver o lance). O texto, a taxa e os fatos ficam à direita. As categorias viram uma lista larga. Na inscrição, os passos ficam numa coluna fixa ao lado da ficha.
- **Mobile.** O quadro ocupa a altura da tela, com selos em cima da imagem, como no site atual. Não há menu hambúrguer: a navegação é uma barra inferior (Início, Etapas, Inscrever, Instagram). A ficha de inscrição ocupa a tela inteira, um passo por vez.

O quadro da etapa tem dois vídeos reais do site atual, em loop e mudos, como o carrossel de lá: Profissional (`profissional-pingo-pra-tras`) e Semifinal Prata (`prata-semifinal-bloqueio-shark`). As fotos continuam na galeria. No quadro entra uma cópia H.264 menor e sem áudio (`quadro-profissional.mp4`, `quadro-prata.mp4`), com `muted`, `playsinline`, `autoplay` e `loop` no HTML. O pôster só fica visível enquanto o arquivo carrega. Fora da tela, ou com a aba oculta, o vídeo pausa. Com menos movimento, não há autoplay: aparece o pôster e o botão Reproduzir. Ver o lance abre o arquivo original, com controles. Esses originais não trazem faixa de áudio.

Transições entre páginas usam a View Transitions API do navegador, com as animações desligadas quando a pessoa pede menos movimento. Entrada das seções, troca de passo da inscrição e um parallax leve no quadro (só desktop) usam `transform` e `opacity`.

## O que o protótipo mostra

Três páginas:

1. **Início** (`index.html`) — quem é a R2, a etapa em cartaz, categorias, como a inscrição funciona hoje, a proposta de Pix automático, etapas anteriores, galeria, um espaço de patrocinadores e o Instagram.
2. **Campeonatos** (`campeonatos.html`) — cards com data, local, categorias, vagas restantes e status **abertas** ou **encerradas**.
3. **Inscrição** (`inscricao.html`) — campeonato, categoria, dupla na lista, dados dos atletas e Pix de demonstração.

A inscrição é por dupla. Cada atleta informa nome, apelido, nascimento e cidade. WhatsApp e Instagram são opcionais. Dá para acrescentar um reserva; o valor não muda. A taxa é **R$ 70,00 por dupla**.

No pagamento, a tela deixa escolher **Mercado Pago** ou **Asaas** e explica o caminho real: a API gera o Pix, o webhook confirma, a vaga fica reservada sem comprovante no WhatsApp. O botão **Simular pagamento** espera um instante e abre a tela **Pagamento confirmado, vaga garantida**, com número de inscrição e resumo.

Nada é cobrado. O QR é um desenho. O copia-e-cola começa com `DEMO-R2-SEM-COBRANCA`. Os dados não saem do navegador.

## O que é real e o que é exemplo

**Real**, vindo do site atual [portalr2sports.vercel.app](https://portalr2sports.vercel.app/) ou da imprensa citada na página:

- Nome, logo, favicon, fotos e vídeos da galeria, e a paleta (preto, navy e dourado) do site atual.
- Instagram [instagram.com/r.2sports](https://www.instagram.com/r.2sports/).
- Etapa **Circuito Regional Sanport de Futevôlei**, 18 e 19 de dezembro de 2026, Orla de Itacaré (BA), início 8h30.
- Inscrições de 30 de novembro, às 8h, até 12 de dezembro, às 23h59.
- Taxa de R$ 70,00 por dupla e o pagamento manual de hoje: Pix e comprovante no WhatsApp. A vaga só vale depois que a R2 confere.
- Categorias e teto de vagas: Avançado 8, Intermediário Ouro 12, Intermediário Prata 16, Misto C 16, Feminino 8, Sub19 16, Kids 8.
- Regra de que só dupla classificada entra na lista.
- Nomes das duplas classificadas copiados do formulário público em 9 de dezembro de 2026. A página de ranking do site atual diz apenas “Em breve”; a lista da inscrição não é o ranking inteiro da temporada.
- Etapas anteriores com fonte na própria página (site atual ou imprensa).

**Exemplo**, sempre com o selo **Exemplo** ou com uma frase dizendo que é ilustrativo:

- Vagas *restantes*. O teto é real; a lotação (inclusive Kids esgotada na etapa Sanport) é fictícia, para demonstrar bloqueio.
- Campeonatos **Copa Exemplo da Maré** (abertas) e **Desafio Exemplo de Verão** (encerradas), com duplas chamadas “Exemplo”.
- Um card de histórico sem fonte e um espaço vazio na galeria.
- Patrocinadores Areia Nova, Cacau da Serra, Maré FM e Oficina do Saque. Não são marcas da R2. O nome Sanport não virou um logo inventado.
- O Pix, o QR, o número da inscrição e a confirmação da vaga.
- Qualquer “já inscrita” que apareça depois de uma simulação nesta aba, ou a 8ª dupla fictícia dos eventos de exemplo.

Não há telefone, e-mail nem WhatsApp da organização: o site atual não publica. O contato fica no Instagram.

Para editar: `js/data.js` (textos, eventos, listas, galeria) e `js/config.js` (taxa em centavos, teto das categorias, gateway padrão e os textos do Mercado Pago e da Asaas).

## Fluxo de inscrição e pagamento

1. A pessoa escolhe o campeonato. Evento encerrado não abre ficha.
2. Escolhe a categoria. Dá para ver o teto e as vagas restantes de exemplo. Categoria em zero não segue.
3. Busca a dupla pelo nome ou pela cidade e seleciona. Apelido e cidade entram no formulário. Nome completo e nascimento não estão na lista.
4. Preenche os dois atletas e, se quiser, o reserva. A ficha avisa que nome, nascimento, cidade, WhatsApp e Instagram são dados pessoais e, nesta demonstração, não saem do navegador. Há um campo escondido contra envio automático. O que a pessoa digita é validado e não entra em HTML cru.
5. Na etapa Pix, escolhe o gateway só para ler como funcionaria. O código é local.
6. **Simular pagamento** imita a espera do webhook (cerca de 1,6 s; menos se o sistema pedir menos movimento).
7. A tela confirma a vaga, mostra `R2-2026-` e o resumo, e desconta uma vaga de exemplo nesta aba.

Hoje, no site da R2, o passo 5 e o 6 não existem: a dupla paga um Pix por fora e manda o comprovante. A vaga espera a conferência humana.

## Como iria para produção

O protótipo estático serve para a conversa. Em produção, o caminho natural é o que a R2 já usa de hospedagem, com estado de verdade:

- **Next.js na Vercel**, como o portal atual, com as páginas de divulgação, campeonatos e inscrição.
- **Banco** (por exemplo Postgres) para inscrições, pagamento e a lista de duplas classificadas. O ranking deixa de ser um arquivo copiado na mão.
- **Mercado Pago ou Asaas**, um dos dois, configurado no servidor. Na inscrição paga, a API cria a cobrança Pix e devolve QR e copia-e-cola de verdade. A escolha dos dois no protótipo é para a R2 decidir; em produção basta um.
- **Webhook** com segredo, em rota de servidor. Mercado Pago avisa pagamento aprovado; Asaas avisa `PAYMENT_RECEIVED` ou `PAYMENT_CONFIRMED`. Só o webhook marca a inscrição como paga. A vaga é reservada nesse momento, por um curto prazo, para não vender a mesma vaga duas vezes.
- A tela de espera do atleta consulta a inscrição até o webhook chegar. Sem comprovante no WhatsApp.
- **Painel da R2** para abrir e fechar etapa, ajustar o teto de vagas, publicar a lista de classificadas, ver quem pagou e estornar ou liberar vaga. O painel não precisa ficar neste repositório estático.

Enquanto o webhook não confirma, a vaga não conta como garantida — o mesmo critério de hoje, só que automático. Taxa e teto continuam em configuração, não espalhados no código da página.
