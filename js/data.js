/* Dados editáveis do protótipo. exemplo: true é fictício e leva o selo Exemplo.
   Taxa, teto de vagas e gateway ficam em js/config.js. */
window.R2_DATA = {
  "stories": [
    {
      "exemplo": false,
      "tipo": "video",
      "kicker": "Categoria Profissional",
      "alt": "Atleta ataca uma bola por cima da rede, em quadra de areia. Quadro do vídeo Profissional publicado no site atual da R2.",
      "thumb": "assets/videos/thumb-pro.webp",
      "poster": "assets/videos/profissional-pingo-pra-tras-poster.webp",
      "src": "assets/videos/profissional-pingo-pra-tras.mp4",
      "legenda": "Profissional · pingo pra trás",
      "fonte": "Vídeo do site atual da R2. Lá ele passa mudo no quadro da etapa. Aqui abre ao tocar em Ver o lance.",
      "acao": "Ver o lance"
    },
    {
      "exemplo": false,
      "tipo": "imagem",
      "kicker": "9ª etapa · Coaraci · Ouro",
      "alt": "Atleta de uniforme dourado aplaudindo na areia na 9ª etapa em Coaraci, categoria Ouro.",
      "thumb": "assets/fotos/thumb-coaraci.webp",
      "src": "assets/fotos/9a-etapa-coaraci-ouro-jogador-aplaudindo.webp",
      "legenda": "9ª etapa · Coaraci · Ouro",
      "fonte": "Foto e legenda do site atual da R2",
      "acao": "Ampliar foto"
    },
    {
      "exemplo": false,
      "tipo": "video",
      "kicker": "Semifinal · Prata",
      "alt": "Dois atletas no bloqueio, sob chuva, na semifinal da categoria Prata.",
      "thumb": "assets/videos/thumb-prata.webp",
      "poster": "assets/videos/prata-semifinal-bloqueio-shark-poster.webp",
      "src": "assets/videos/prata-semifinal-bloqueio-shark.mp4",
      "legenda": "Semifinal · Prata",
      "fonte": "Vídeo do site atual da R2 (arquivo prata-semifinal-bloqueio-shark).",
      "acao": "Ver o lance"
    },
    {
      "exemplo": false,
      "tipo": "imagem",
      "kicker": "Pódio feminino · 8ª etapa · Itapé",
      "alt": "Duas atletas com troféus depois do pódio feminino da 8ª etapa em Itapé.",
      "thumb": "assets/fotos/thumb-itape.webp",
      "src": "assets/fotos/8a-etapa-itape-feminino-podio.webp",
      "legenda": "Pódio feminino · 8ª etapa · Itapé",
      "fonte": "Foto e legenda do site atual da R2",
      "acao": "Ampliar foto"
    }
  ],
  "contato": {
    "instagram": "https://www.instagram.com/r.2sports/",
    "handle": "@r.2sports",
    "siteAtual": "https://portalr2sports.vercel.app/",
    "nota": "O Instagram @r.2sports é o contato publicado no site atual. Este protótipo não inventa telefone, e-mail ou WhatsApp da organização."
  },
  "sobre": [
    "A R2 Sports organiza etapas de futevôlei em Itacaré e no Circuito Regional Sanport de Futevôlei, no sul da Bahia. O site atual da organização recebe a inscrição da dupla para a etapa e explica o pagamento manual por Pix.",
    "A etapa real usada neste protótipo é o Circuito Regional Sanport de Futevôlei, dias 18 e 19 de dezembro de 2026, na Orla de Itacaré. As inscrições, no site atual, vão de 30 de novembro, às 8h, até 12 de dezembro, às 23h59. O início da etapa é às 8h30.",
    "Em Avançado, Intermediário Ouro, Intermediário Prata, Misto C, Feminino, Sub19 e Kids, só jogam as duplas classificadas no ranking. Na inscrição, a dupla escolhe o próprio nome na lista."
  ],
  "comoFuncionaHoje": [
    "Inscreva a dupla aqui no site.",
    "Nas categorias do ranking, escolha a sua dupla na lista de classificadas.",
    "Pague {taxa} pelo Pix.",
    "Mande o comprovante no WhatsApp da R2.",
    "A R2 confere o pagamento e confirma a vaga."
  ],
  "proposta": [
    "A dupla escolhe o campeonato, a categoria e o nome na lista.",
    "O Pix nasce na hora pela API do Mercado Pago ou da Asaas. Nesta tela ele é só uma simulação.",
    "O webhook do gateway avisa que o Pix caiu.",
    "A vaga fica garantida sem mandar comprovante no WhatsApp."
  ],
  "historico": [
    {
      "exemplo": false,
      "titulo": "8ª etapa · Itapé",
      "texto": "Pódio feminino. A foto e a legenda estão no carrossel do site atual da R2.",
      "fonte": "Site atual da R2"
    },
    {
      "exemplo": false,
      "titulo": "9ª etapa · Coaraci",
      "texto": "Categoria Ouro. A foto de um atleta aplaudindo na areia está no site atual, com essa legenda.",
      "fonte": "Site atual da R2"
    },
    {
      "exemplo": false,
      "titulo": "Temporada 2025",
      "texto": "Reportagens descreveram dez etapas, em Ubatã, Itabuna, Ilhéus, Ubaitaba, Itagibá, Itajuípe, Barra Grande, Canavieiras, Itacaré e Ibirapitanga. A final foi em 20 e 21 de dezembro de 2025, na Arena Central, em Ilhéus, com a premiação Melhores do Ano R2 Sports.",
      "fonte": "Ilhéus Eventos e O Tabuleiro, dezembro de 2025",
      "links": [
        {
          "rotulo": "Ilhéus Eventos",
          "href": "https://ilheuseventos.com.br/noticias/esporte/tapa-final-do-circuito-regional-sanport-de-futevolei-acontece-em-ilheus-nos-dias-20-e-21/"
        },
        {
          "rotulo": "O Tabuleiro",
          "href": "https://www.otabuleiro.com.br/blog/etapa-final-do-circuito-regional-sanport-de-futev-lei-acontece-no-pr-ximo-fim-de-semana"
        }
      ]
    },
    {
      "exemplo": false,
      "titulo": "Ibirapitanga · dezembro de 2025",
      "texto": "Uma reportagem sobre a etapa de 5 a 7 de dezembro de 2025, na Praça do São Pedro, citou a parceria da prefeitura com a R2 Sports e falou em 120 duplas, sete categorias e atletas de cerca de 40 cidades.",
      "fonte": "Ipolitica, dezembro de 2025",
      "links": [
        {
          "rotulo": "Ipolitica",
          "href": "https://ipolitica.blog.br/tag/futevolei/"
        }
      ]
    },
    {
      "exemplo": false,
      "titulo": "Abertura de 2026 · Ubatã",
      "texto": "A Prefeitura de Itacaré descreveu a largada da temporada em Ubatã, de 13 a 15 de março de 2026, e a final prevista para dezembro, na Orla de Itacaré.",
      "fonte": "Prefeitura de Itacaré, março de 2026",
      "links": [
        {
          "rotulo": "Prefeitura de Itacaré",
          "href": "https://itacare.ba.gov.br/itacare-da-show-na-abertura-do-circuito-regional-de-futevolei-2026/"
        }
      ]
    },
    {
      "exemplo": false,
      "titulo": "2ª etapa de 2026 · Taboquinhas",
      "texto": "A imprensa local descreveu a 2ª etapa do 6º Circuito Regional Sanport na Arena Beira Rio, em Taboquinhas (Itacaré), no início de abril de 2026, com atletas de dezenas de municípios baianos.",
      "fonte": "BN News Itacaré, 6 de abril de 2026",
      "links": [
        {
          "rotulo": "BN News Itacaré",
          "href": "https://www.bnnewsitacare.com.br/noticia/entra-para-a-historia-com-etapa-regional-de-futevolei-na-arena-beira-rio"
        }
      ]
    },
    {
      "exemplo": true,
      "titulo": "Etapa Exemplo da Orla",
      "texto": "Card fictício para mostrar onde entra uma etapa antiga quando ainda não houver data, foto ou fonte. Apague ou substitua à vontade.",
      "fonte": "Exemplo"
    }
  ],
  "galeria": [
    {
      "exemplo": false,
      "tipo": "imagem",
      "thumb": "assets/fotos/thumb-itape.webp",
      "src": "assets/fotos/8a-etapa-itape-feminino-podio.webp",
      "alt": "Duas atletas sentadas em um banco amarelo, segurando troféus, após o pódio feminino da 8ª etapa em Itapé.",
      "legenda": "Pódio feminino · 8ª etapa · Itapé",
      "fonte": "Foto e legenda do site atual da R2"
    },
    {
      "exemplo": false,
      "tipo": "imagem",
      "thumb": "assets/fotos/thumb-coaraci.webp",
      "src": "assets/fotos/9a-etapa-coaraci-ouro-jogador-aplaudindo.webp",
      "alt": "Atleta de uniforme dourado, de costas, aplaudindo na areia na 9ª etapa em Coaraci, categoria Ouro.",
      "legenda": "9ª etapa · Coaraci · Ouro",
      "fonte": "Foto e legenda do site atual da R2"
    },
    {
      "exemplo": false,
      "tipo": "video",
      "src": "assets/videos/profissional-pingo-pra-tras.mp4",
      "poster": "assets/videos/profissional-pingo-pra-tras-poster.webp",
      "thumb": "assets/videos/thumb-pro.webp",
      "alt": "Atleta sobe para atacar uma bola amarela por cima da rede, em uma quadra de areia.",
      "legenda": "Profissional · pingo pra trás",
      "fonte": "Vídeo do site atual da R2 (arquivo profissional-pingo-pra-tras)"
    },
    {
      "exemplo": false,
      "tipo": "video",
      "src": "assets/videos/prata-semifinal-bloqueio-shark.mp4",
      "poster": "assets/videos/prata-semifinal-bloqueio-shark-poster.webp",
      "thumb": "assets/videos/thumb-prata.webp",
      "alt": "Dois atletas no bloqueio, sob chuva, em uma quadra de areia coberta por tendas.",
      "legenda": "Semifinal · Prata",
      "fonte": "Vídeo do site atual da R2 (arquivo prata-semifinal-bloqueio-shark). A página chama o quadro de Semifinal · Prata."
    },
    {
      "exemplo": true,
      "tipo": "placeholder",
      "alt": "Espaço vazio para uma foto de exemplo, sem imagem real.",
      "legenda": "Espaço para uma foto nova",
      "fonte": "Exemplo. Não há foto aqui de propósito."
    }
  ],
  "patrocinadores": [
    {
      "exemplo": true,
      "nome": "Areia Nova",
      "segmento": "Alimentação de praia"
    },
    {
      "exemplo": true,
      "nome": "Cacau da Serra",
      "segmento": "Produtos locais"
    },
    {
      "exemplo": true,
      "nome": "Maré FM",
      "segmento": "Rádio"
    },
    {
      "exemplo": true,
      "nome": "Oficina do Saque",
      "segmento": "Equipamentos"
    }
  ],
  "cidades": [
    "Alcobaça",
    "Almadina",
    "Arraial d'Ajuda",
    "Aurelino Leal",
    "Barra do Rocha",
    "Barra Grande",
    "Brumado",
    "Buerarema",
    "Cairu",
    "Camacã",
    "Camaçari",
    "Canavieiras",
    "Caraíva",
    "Coaraci",
    "Coroa Vermelha",
    "Eunápolis",
    "Feira de Santana",
    "Floresta Azul",
    "Gandu",
    "Gongogi",
    "Guaibim",
    "Ibicaraí",
    "Ibirapitanga",
    "Ibirataia",
    "Ilhéus",
    "Ipiaú",
    "Itabela",
    "Itabuna",
    "Itacaré",
    "Itagibá",
    "Itajuípe",
    "Itapé",
    "Itapitanga",
    "Ituberá",
    "Japomirim",
    "Jequié",
    "Maraú",
    "Mascote",
    "Morro de São Paulo",
    "Porto Seguro",
    "Prado",
    "Salvador",
    "Santa Cruz Cabrália",
    "Santo Antônio",
    "Saquaíra",
    "Serra Grande",
    "Taipu de Dentro",
    "Taipu de Fora",
    "Teolândia",
    "Trancoso",
    "Ubaitaba",
    "Ubatã",
    "Una",
    "Uruçuca",
    "Valença",
    "Vitória da Conquista"
  ],
  "ranking": {
    "avancado": [
      {
        "id": "7c3c305a-b644-459b-a7aa-b1a0d9ed5246",
        "posicao": "1º",
        "rotulo": "1º · WELL E KAUÃ/ JP · ILHÉUS",
        "atleta1": "WELL",
        "atleta2": "KAUÃ",
        "reservas": [
          "JP"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "3a542383-4e2a-46d8-8293-0609bd759879",
        "posicao": "2º",
        "rotulo": "2º · ARTHUR E STARLEY/ QUEBRADEIRA · ILHÉUS/ MORRO DE SP",
        "atleta1": "ARTHUR",
        "atleta2": "STARLEY",
        "reservas": [
          "QUEBRADEIRA"
        ],
        "cidades": [
          "ILHÉUS",
          "MORRO DE SP"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "98c90e09-9318-4f31-ae6a-ffb7cf70cbe6",
        "posicao": "3º",
        "rotulo": "3º · COALA E IGOR/ BRYAN · CAMAÇARI",
        "atleta1": "COALA",
        "atleta2": "IGOR",
        "reservas": [
          "BRYAN"
        ],
        "cidades": [
          "CAMAÇARI"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "0656cefd-999b-498b-ac9b-20515d15ad87",
        "posicao": "4º",
        "rotulo": "4º · RIQUE E GRANADA/ VINI/ JP · MORRO DE SP/ ITABUNA",
        "atleta1": "RIQUE",
        "atleta2": "GRANADA",
        "reservas": [
          "VINI",
          "JP"
        ],
        "cidades": [
          "MORRO DE SP",
          "ITABUNA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "4865a089-e80b-4d92-bf49-49d95a258dc5",
        "posicao": "5º",
        "rotulo": "5º · JALISSON E BILA/ DAN/ KAUÊ · ITACARÉ/ ILHÉUS",
        "atleta1": "JALISSON",
        "atleta2": "BILA",
        "reservas": [
          "DAN",
          "KAUÊ"
        ],
        "cidades": [
          "ITACARÉ",
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "deb6f728-2788-417d-b14a-84cdbc978dd3",
        "posicao": "6º",
        "rotulo": "6º · MURILO E IURI/ GABRIEL · PORTO SEGURO E FSA",
        "atleta1": "MURILO",
        "atleta2": "IURI",
        "reservas": [
          "GABRIEL"
        ],
        "cidades": [
          "PORTO SEGURO E FSA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "78b4d517-2472-4502-b604-2c50649f6444",
        "posicao": "7º",
        "rotulo": "7º · RONDY/ LUCAS E PIU/ DANIEL · ILHÉUS",
        "atleta1": "RONDY",
        "atleta2": "PIU",
        "reservas": [
          "LUCAS",
          "DANIEL"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "86620169-c378-4cb9-8eb5-91001af62d40",
        "posicao": "8º",
        "rotulo": "8º · DAVI E ALISSON/ DAVI · BARRA GRANDE",
        "atleta1": "DAVI",
        "atleta2": "ALISSON",
        "reservas": [
          "DAVI"
        ],
        "cidades": [
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "ouro": [
      {
        "id": "f980f62f-6aad-4590-9702-dd7eb395db99",
        "posicao": "1º",
        "rotulo": "1º · DAVI E DAVI/ IGOR · BARRA GRANDE/ MORRO DE SP",
        "atleta1": "DAVI",
        "atleta2": "DAVI",
        "reservas": [
          "IGOR"
        ],
        "cidades": [
          "BARRA GRANDE",
          "MORRO DE SP"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "729b27c3-41b0-4aaa-baa2-ded4e5076c6d",
        "posicao": "2º",
        "rotulo": "2º · JOÃO E MARCEL*/ EDUARDO · CANAVIEIRAS",
        "atleta1": "JOÃO",
        "atleta2": "MARCEL*",
        "reservas": [
          "EDUARDO"
        ],
        "cidades": [
          "CANAVIEIRAS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "8f71b103-a45f-486f-a68e-6f3f20ed4939",
        "posicao": "3º",
        "rotulo": "3º · DUDU E ALISSON/ CANELA · V. CONQUISTA/ BARRA GRANDE",
        "atleta1": "DUDU",
        "atleta2": "ALISSON",
        "reservas": [
          "CANELA"
        ],
        "cidades": [
          "V. CONQUISTA",
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "1a351154-9ad0-45a1-8e18-44cc83edf7a4",
        "posicao": "4º",
        "rotulo": "4º · PESADELO E KENNEDY/ VIVAS · SSA/ FEIRA DE SANTANA",
        "atleta1": "PESADELO",
        "atleta2": "KENNEDY",
        "reservas": [
          "VIVAS"
        ],
        "cidades": [
          "SSA",
          "FEIRA DE SANTANA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "76a1bb15-6d40-4570-a7cd-618ac64656a6",
        "posicao": "5º",
        "rotulo": "5º · GALEGO E PEDROVIC/ RILQUE · PRADO/ ALCOBAÇA/ PORTO",
        "atleta1": "GALEGO",
        "atleta2": "PEDROVIC",
        "reservas": [
          "RILQUE"
        ],
        "cidades": [
          "PRADO",
          "ALCOBAÇA",
          "PORTO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "e43adf99-fb75-46f1-b824-533369b079a0",
        "posicao": "6º",
        "rotulo": "6º · ZÉ E SAMIR/ RYAN · ITAJUÍPE/ ITACARÉ",
        "atleta1": "ZÉ",
        "atleta2": "SAMIR",
        "reservas": [
          "RYAN"
        ],
        "cidades": [
          "ITAJUÍPE",
          "ITACARÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "ed8c2bac-8410-4491-9172-753300b544c7",
        "posicao": "7º",
        "rotulo": "7º · LUIZINHO E GUSTAVO/ JOÃO · UBATÃ/ BARRA DO ROCHA",
        "atleta1": "LUIZINHO",
        "atleta2": "GUSTAVO",
        "reservas": [
          "JOÃO"
        ],
        "cidades": [
          "UBATÃ",
          "BARRA DO ROCHA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "bf03e930-136a-444b-bb25-0dd559b5959d",
        "posicao": "8º",
        "rotulo": "8º · HYGNER E TIAGO/ BRYAN · BUERAREMA/ ST ANTONIO",
        "atleta1": "HYGNER",
        "atleta2": "TIAGO",
        "reservas": [
          "BRYAN"
        ],
        "cidades": [
          "BUERAREMA",
          "ST ANTONIO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "f006864b-190f-4c25-98e1-aa65ad615546",
        "posicao": "9º",
        "rotulo": "9º · MURILO E GAFANHOTO/ CHAPA · ARRAIAL D'AJUDA/ SALVADOR",
        "atleta1": "MURILO",
        "atleta2": "GAFANHOTO",
        "reservas": [
          "CHAPA"
        ],
        "cidades": [
          "ARRAIAL D'AJUDA",
          "SALVADOR"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "e2596e1e-4290-4c1c-9198-c29bbcb9d635",
        "posicao": "10º",
        "rotulo": "10º · RAYAN E LUCCA · ITACARÉ",
        "atleta1": "RAYAN",
        "atleta2": "LUCCA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "8145c81d-784b-41cb-b0ba-4b55ed1d7599",
        "posicao": "11º",
        "rotulo": "11º · PEPEU E VITINHO/ CABELO · ILHÉUS/ UBAITABA",
        "atleta1": "PEPEU",
        "atleta2": "VITINHO",
        "reservas": [
          "CABELO"
        ],
        "cidades": [
          "ILHÉUS",
          "UBAITABA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "f36f73b9-8793-4045-b473-8fbc36158ebd",
        "posicao": "12º",
        "rotulo": "12º · MP E JHON · ILHÉUS",
        "atleta1": "MP",
        "atleta2": "JHON",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "prata": [
      {
        "id": "65f6710f-e808-498a-b203-dce5e66cf857",
        "posicao": "1º",
        "rotulo": "1º · KAIQUE E RENAN/ SAMUEL · BARRA GRANDE",
        "atleta1": "KAIQUE",
        "atleta2": "RENAN",
        "reservas": [
          "SAMUEL"
        ],
        "cidades": [
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "1d9e6a11-d29f-4353-ac2c-b4cca9d8bee1",
        "posicao": "2º",
        "rotulo": "2º · DUDU/ ISAC E QUEBRADEIRA · VITÓRIA DA CONQUISTA",
        "atleta1": "DUDU",
        "atleta2": "QUEBRADEIRA",
        "reservas": [
          "ISAC"
        ],
        "cidades": [
          "VITÓRIA DA CONQUISTA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "734f1f32-1fe8-4c57-8824-9253927c5c0d",
        "posicao": "3º",
        "rotulo": "3º · FORMIGA E DAVI/ JOÃO · UBATÃ/ MORRO DE SP",
        "atleta1": "FORMIGA",
        "atleta2": "DAVI",
        "reservas": [
          "JOÃO"
        ],
        "cidades": [
          "UBATÃ",
          "MORRO DE SP"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "87819f50-72fd-41fe-b9e1-670d317bfdc6",
        "posicao": "4º",
        "rotulo": "4º · ALVES E BRANCO/ GUI · já inscrita",
        "atleta1": "ALVES",
        "atleta2": "BRANCO",
        "reservas": [
          "GUI"
        ],
        "cidades": [
          "já inscrita"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "d473e967-678b-40fa-813f-64a407c342f4",
        "posicao": "5º",
        "rotulo": "5º · CANELA E PEDRO/ GABRIEL · CANAVIEIRAS",
        "atleta1": "CANELA",
        "atleta2": "PEDRO",
        "reservas": [
          "GABRIEL"
        ],
        "cidades": [
          "CANAVIEIRAS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "29a1a31c-a285-47e9-acd1-4307806bfcd8",
        "posicao": "6º",
        "rotulo": "6º · THÉO E JOÃO/ THIAGO · BUERAREMA",
        "atleta1": "THÉO",
        "atleta2": "JOÃO",
        "reservas": [
          "THIAGO"
        ],
        "cidades": [
          "BUERAREMA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "38623e33-10fd-46e4-8fbd-7c6073f9c64f",
        "posicao": "7º",
        "rotulo": "7º · CHAPA E KEU · SANTA CRUZ CABRÁLIA",
        "atleta1": "CHAPA",
        "atleta2": "KEU",
        "reservas": [],
        "cidades": [
          "SANTA CRUZ CABRÁLIA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "b41309b1-c29c-46c5-be4d-1d5472ee1d01",
        "posicao": "8º",
        "rotulo": "8º · GABRIEL E PEQUENO/ GUI · ITAGIBÁ",
        "atleta1": "GABRIEL",
        "atleta2": "PEQUENO",
        "reservas": [
          "GUI"
        ],
        "cidades": [
          "ITAGIBÁ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "8862bdf3-364a-4c33-a3ce-b1e71de71e2f",
        "posicao": "9º",
        "rotulo": "9º · GUSTAVO E SAPO/ GIL · UBATÃ/ BARRA DO ROCHA",
        "atleta1": "GUSTAVO",
        "atleta2": "SAPO",
        "reservas": [
          "GIL"
        ],
        "cidades": [
          "UBATÃ",
          "BARRA DO ROCHA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "ec134da5-d97e-491c-8b3a-59d6d07cdd5e",
        "posicao": "10º",
        "rotulo": "10º · PAULO/ CAUÊ/ EDUARDO · UBAITABA/ VALENÇA",
        "atleta1": "PAULO",
        "atleta2": "",
        "reservas": [
          "CAUÊ",
          "EDUARDO"
        ],
        "cidades": [
          "UBAITABA",
          "VALENÇA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "0190dcc8-a58f-4730-9171-12a6ea09fee7",
        "posicao": "12º",
        "rotulo": "12º · PÃO E THALES · IBIRAPITANGA/ BG",
        "atleta1": "PÃO",
        "atleta2": "THALES",
        "reservas": [],
        "cidades": [
          "IBIRAPITANGA",
          "BG"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "95e64bb4-94b8-4544-a468-08c6678e378e",
        "posicao": "13º",
        "rotulo": "13º · JOÃO E ARTHUR · já inscrita",
        "atleta1": "JOÃO",
        "atleta2": "ARTHUR",
        "reservas": [],
        "cidades": [
          "já inscrita"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "dc2e4713-e4dd-4fe1-b603-c0477aefe3b2",
        "posicao": "14º",
        "rotulo": "14º · IURI E SERGINHO · FLORESTA AZUL/ ITAPÉ",
        "atleta1": "IURI",
        "atleta2": "SERGINHO",
        "reservas": [],
        "cidades": [
          "FLORESTA AZUL",
          "ITAPÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "37bc518b-2821-4be4-9196-cd1189ce5a26",
        "posicao": "16º",
        "rotulo": "16º · RONALD E THAUAN/ BODE · ILHÉUS/ UBATÃ",
        "atleta1": "RONALD",
        "atleta2": "THAUAN",
        "reservas": [
          "BODE"
        ],
        "cidades": [
          "ILHÉUS",
          "UBATÃ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "4a3e945e-354a-4a31-a08f-797972bdfaaa",
        "posicao": "17º",
        "rotulo": "17º · CAIO E SAMUEL/ NERES · ITAJUÍPE/ ITAPITANGA",
        "atleta1": "CAIO",
        "atleta2": "SAMUEL",
        "reservas": [
          "NERES"
        ],
        "cidades": [
          "ITAJUÍPE",
          "ITAPITANGA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "c7a4b4c7-2b6e-4ff0-9fd4-015884ac0584",
        "posicao": "18º",
        "rotulo": "18º · NETO E RIQUE · IBICARAÍ",
        "atleta1": "NETO",
        "atleta2": "RIQUE",
        "reservas": [],
        "cidades": [
          "IBICARAÍ"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "misto-c": [
      {
        "id": "5a21baf3-b8f4-4c69-9c3b-7c6a5cd15ff9",
        "posicao": "1º",
        "rotulo": "1º · LARISSA E ARTHUR · ITABUNA",
        "atleta1": "LARISSA",
        "atleta2": "ARTHUR",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "4e1f0fed-10cf-4915-9444-7c83dbf1b9a8",
        "posicao": "2º",
        "rotulo": "2º · VITÓRIA GOMES E ALVES · ITUBERÁ",
        "atleta1": "VITÓRIA GOMES",
        "atleta2": "ALVES",
        "reservas": [],
        "cidades": [
          "ITUBERÁ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "9718a86d-79ab-4b5d-a55b-9340bbe9fc9c",
        "posicao": "3º",
        "rotulo": "3º · VITÓRIA E DUDU · PORTO SEGURO",
        "atleta1": "VITÓRIA",
        "atleta2": "DUDU",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "5980379f-509c-4aeb-8100-ce1a1b7147f4",
        "posicao": "4º",
        "rotulo": "4º · ALICIA/ ANGELINA E ROBERTHI · ITACARÉ",
        "atleta1": "ALICIA",
        "atleta2": "ROBERTHI",
        "reservas": [
          "ANGELINA"
        ],
        "cidades": [
          "ITACARÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "58031e99-d393-4ba7-a84a-1ba2cac968ff",
        "posicao": "5º",
        "rotulo": "5º · LAINE E JOÃO/ RAMON · ILHÉUS",
        "atleta1": "LAINE",
        "atleta2": "JOÃO",
        "reservas": [
          "RAMON"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "6e31fef0-d027-45de-9060-9ee3e2225c42",
        "posicao": "6º",
        "rotulo": "6º · EDY/ KALILE E STARLEY · VITÓRIA DA CONQUISTA",
        "atleta1": "EDY",
        "atleta2": "STARLEY",
        "reservas": [
          "KALILE"
        ],
        "cidades": [
          "VITÓRIA DA CONQUISTA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "1dcdbce9-8932-471f-8ffa-9d3445988172",
        "posicao": "8º",
        "rotulo": "8º · MARI E MENDES · IBICARAÍ",
        "atleta1": "MARI",
        "atleta2": "MENDES",
        "reservas": [],
        "cidades": [
          "IBICARAÍ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "fca5c619-fa9a-40ef-9615-535c25a925c5",
        "posicao": "9º",
        "rotulo": "9º · AMANDA E MURILO · CABRÁLIA",
        "atleta1": "AMANDA",
        "atleta2": "MURILO",
        "reservas": [],
        "cidades": [
          "CABRÁLIA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "5d872e60-abc4-47d0-a9a5-31fc518bc9ae",
        "posicao": "10º",
        "rotulo": "10º · JULIA E LÉO · ITACARÉ",
        "atleta1": "JULIA",
        "atleta2": "LÉO",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "a709acbd-3399-4c49-a6c6-9f420d3945fd",
        "posicao": "11º",
        "rotulo": "11º · NICOLY E GRANADA · MORRO DE SÃO PAULO",
        "atleta1": "NICOLY",
        "atleta2": "GRANADA",
        "reservas": [],
        "cidades": [
          "MORRO DE SÃO PAULO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "c41f5343-b686-4e1f-8198-f4e35c6986af",
        "posicao": "12º",
        "rotulo": "12º · LUIZA/ SONINHA E EDUARDO · COARACI/ ALMADINA",
        "atleta1": "LUIZA",
        "atleta2": "EDUARDO",
        "reservas": [
          "SONINHA"
        ],
        "cidades": [
          "COARACI",
          "ALMADINA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "3a11ef8e-2426-49d5-9b03-782e04dcfbc8",
        "posicao": "13º",
        "rotulo": "13º · LAURA E KITO/ RHIAN · ILHÉUS",
        "atleta1": "LAURA",
        "atleta2": "KITO",
        "reservas": [
          "RHIAN"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "cede2922-6688-493a-9247-0bc7fe034cee",
        "posicao": "14º",
        "rotulo": "14º · DUDINHA E JALISSON/ GUSTAVO · CANAVIEIRAS",
        "atleta1": "DUDINHA",
        "atleta2": "JALISSON",
        "reservas": [
          "GUSTAVO"
        ],
        "cidades": [
          "CANAVIEIRAS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "6165caca-96c9-447b-a21b-b28b149a6dc5",
        "posicao": "15º",
        "rotulo": "15º · VANNA E THALES/ CORINGA · IBIRAPITANGA",
        "atleta1": "VANNA",
        "atleta2": "THALES",
        "reservas": [
          "CORINGA"
        ],
        "cidades": [
          "IBIRAPITANGA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "004e8f8e-a887-4aad-8094-f1761d31c197",
        "posicao": "16º",
        "rotulo": "16º · LET E BILA/ CAIO · já inscrita",
        "atleta1": "LET",
        "atleta2": "BILA",
        "reservas": [
          "CAIO"
        ],
        "cidades": [
          "já inscrita"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "caa2f692-9fbf-4c07-a85d-bb956adaa52d",
        "posicao": "17º",
        "rotulo": "17º · LAVINIA E GUI/ ASLAN · ILHÉUS",
        "atleta1": "LAVINIA",
        "atleta2": "GUI",
        "reservas": [
          "ASLAN"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "feminino": [
      {
        "id": "51fbd82c-cd79-4643-af9d-ba9719421ea2",
        "posicao": "1º",
        "rotulo": "1º · GABI PARRACHO E LAÍS · PORTO SEGURO",
        "atleta1": "GABI PARRACHO",
        "atleta2": "LAÍS",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "550e5491-403a-410a-a491-11b79e7f8b72",
        "posicao": "2º",
        "rotulo": "2º · CAMILA E LUDMILA · ITACARÉ/ AURELINO LEAL",
        "atleta1": "CAMILA",
        "atleta2": "LUDMILA",
        "reservas": [],
        "cidades": [
          "ITACARÉ",
          "AURELINO LEAL"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "963a24b7-916e-4b89-8e39-d44bec98a011",
        "posicao": "3º",
        "rotulo": "3º · BIA BERGER E NANDA · CABRALIA/ MACARANI",
        "atleta1": "BIA BERGER",
        "atleta2": "NANDA",
        "reservas": [],
        "cidades": [
          "CABRALIA",
          "MACARANI"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "2fc9722e-6820-4250-aeab-af07b9297d1e",
        "posicao": "4º",
        "rotulo": "4º · LUANE E MARI · IPIAÚ/ MSP",
        "atleta1": "LUANE",
        "atleta2": "MARI",
        "reservas": [],
        "cidades": [
          "IPIAÚ",
          "MSP"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "e86dd16b-ac77-41b7-94f1-f3de9ac39e7e",
        "posicao": "5º",
        "rotulo": "5º · BRUNA/ BIA/ PAULINHA E HELENA · IBIRAPITANGA/ ILHÉUS/ SSA",
        "atleta1": "BRUNA",
        "atleta2": "HELENA",
        "reservas": [
          "BIA",
          "PAULINHA"
        ],
        "cidades": [
          "IBIRAPITANGA",
          "ILHÉUS",
          "SSA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "ffe67f55-0a4b-44bc-b68c-8d704332f094",
        "posicao": "6º",
        "rotulo": "6º · GABRIELA E KATARINA · ILHÉUS",
        "atleta1": "GABRIELA",
        "atleta2": "KATARINA",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "59462700-9517-46d0-b51a-507cd4038b88",
        "posicao": "7º",
        "rotulo": "7º · INGRID E DANDARA · BARRA GRANDE",
        "atleta1": "INGRID",
        "atleta2": "DANDARA",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "5437bc19-d044-47a4-b5a4-560197e92a1e",
        "posicao": "8º",
        "rotulo": "8º · LAVINIA E VITORIA/ NICOLY/ LAURA · ILHÉUS/ PORTO SEGURO/ MSP",
        "atleta1": "LAVINIA",
        "atleta2": "VITORIA",
        "reservas": [
          "NICOLY",
          "LAURA"
        ],
        "cidades": [
          "ILHÉUS",
          "PORTO SEGURO",
          "MSP"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "sub19": [
      {
        "id": "af640569-d5ca-41cf-85ca-ea1564c6ddfe",
        "posicao": "1º",
        "rotulo": "1º · FORMIGA E VT/ SAPO · UBATÃ/ UBAITABA/ B. ROCHA",
        "atleta1": "FORMIGA",
        "atleta2": "VT",
        "reservas": [
          "SAPO"
        ],
        "cidades": [
          "UBATÃ",
          "UBAITABA",
          "B. ROCHA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "a5380812-c48e-44d1-8ade-8be679f6f96e",
        "posicao": "2º",
        "rotulo": "2º · KAIQUE E DAN/ LUAN · BARRA GRANDE",
        "atleta1": "KAIQUE",
        "atleta2": "DAN",
        "reservas": [
          "LUAN"
        ],
        "cidades": [
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "59150157-72a4-4dc4-bdea-05fe6f805819",
        "posicao": "3º",
        "rotulo": "3º · CHAPA/ KEU E ARTHUR · SANTA CRUZ CABRÁLIA",
        "atleta1": "CHAPA",
        "atleta2": "ARTHUR",
        "reservas": [
          "KEU"
        ],
        "cidades": [
          "SANTA CRUZ CABRÁLIA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "450b39af-7476-401a-8cb2-92bf88ea39c6",
        "posicao": "4º",
        "rotulo": "4º · DAVI/ CANELA E DIDI · PORTO SEGURO",
        "atleta1": "DAVI",
        "atleta2": "DIDI",
        "reservas": [
          "CANELA"
        ],
        "cidades": [
          "PORTO SEGURO"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "1df872f3-6dca-4c1e-9a64-6701ca5e31bc",
        "posicao": "5º",
        "rotulo": "5º · PAULO E SAMUEL/ JAPA · UBAITABA",
        "atleta1": "PAULO",
        "atleta2": "SAMUEL",
        "reservas": [
          "JAPA"
        ],
        "cidades": [
          "UBAITABA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "f929fe0a-7f99-4dae-ac3e-47e529a0acba",
        "posicao": "6º",
        "rotulo": "6º · NERES E SAMUEL/ MAJOR · ITAJUÍPE/ ITAPITANGA",
        "atleta1": "NERES",
        "atleta2": "SAMUEL",
        "reservas": [
          "MAJOR"
        ],
        "cidades": [
          "ITAJUÍPE",
          "ITAPITANGA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "5c572246-c794-4ac9-b992-8b5c36c72922",
        "posicao": "7º",
        "rotulo": "7º · DAVI E GUI · ITAGIBÁ",
        "atleta1": "DAVI",
        "atleta2": "GUI",
        "reservas": [],
        "cidades": [
          "ITAGIBÁ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "df47cea6-390b-4d11-bf42-f9ae0f9c8be7",
        "posicao": "8º",
        "rotulo": "8º · RHIAN E CAIO/ PH · ILHÉUS",
        "atleta1": "RHIAN",
        "atleta2": "CAIO",
        "reservas": [
          "PH"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "734dbe36-9ee5-48d2-bd8b-ac6f42ea4d5a",
        "posicao": "10º",
        "rotulo": "10º · DOS SANTOS E GUSTAVO/ IAGO · ITAJUÍPE",
        "atleta1": "DOS SANTOS",
        "atleta2": "GUSTAVO",
        "reservas": [
          "IAGO"
        ],
        "cidades": [
          "ITAJUÍPE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "3dc6fd3f-7194-435d-a406-01770982b137",
        "posicao": "11º",
        "rotulo": "11º · RONALD E PEDRO/ THAUAN · UBATÃ",
        "atleta1": "RONALD",
        "atleta2": "PEDRO",
        "reservas": [
          "THAUAN"
        ],
        "cidades": [
          "UBATÃ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "952c056d-7939-4199-ac30-97dca92426e0",
        "posicao": "12º",
        "rotulo": "12º · CABELINHO E LIPE · ILHÉUS",
        "atleta1": "CABELINHO",
        "atleta2": "LIPE",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "ba4a1173-6d67-4459-8897-5528ffbcbb4f",
        "posicao": "13º",
        "rotulo": "13º · ARIEL E GP · ITABUNA",
        "atleta1": "ARIEL",
        "atleta2": "GP",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "1e34282f-61a3-4c95-a0bc-c54dc022afef",
        "posicao": "14º",
        "rotulo": "14º · THÉO E JOÃO/ KAUN · BUERAREMA/ ITAJUÍPE",
        "atleta1": "THÉO",
        "atleta2": "JOÃO",
        "reservas": [
          "KAUN"
        ],
        "cidades": [
          "BUERAREMA",
          "ITAJUÍPE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "2d999b2f-f7a9-4ec4-9110-ddfd640f5131",
        "posicao": "15º",
        "rotulo": "15º · NALBINHO E MENESES · ITAJUÍPE/ COARACI",
        "atleta1": "NALBINHO",
        "atleta2": "MENESES",
        "reservas": [],
        "cidades": [
          "ITAJUÍPE",
          "COARACI"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "b9248e7f-b7e1-47da-98bc-a8bd9d049a72",
        "posicao": "16º",
        "rotulo": "16º · THALES E GUI/ UDSON · IBIRAPITANGA",
        "atleta1": "THALES",
        "atleta2": "GUI",
        "reservas": [
          "UDSON"
        ],
        "cidades": [
          "IBIRAPITANGA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "d705512d-1ff1-4cd8-9f43-128073e57e0f",
        "posicao": "17º",
        "rotulo": "17º · GUGU/ PEDRO E BIRO · CANAVIEIRAS",
        "atleta1": "GUGU",
        "atleta2": "BIRO",
        "reservas": [
          "PEDRO"
        ],
        "cidades": [
          "CANAVIEIRAS"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ],
    "kids": [
      {
        "id": "fab96c22-8184-436c-af34-e840f45e7d62",
        "posicao": "1º",
        "rotulo": "1º · DAVI E MIGUEL · PORTO SEGURO/ ITABELA",
        "atleta1": "DAVI",
        "atleta2": "MIGUEL",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO",
          "ITABELA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "37fd7592-227b-44e4-9bb3-ca44d1230204",
        "posicao": "2º",
        "rotulo": "2º · DAN E ARTHUR/ PEDRO · ITACARÉ",
        "atleta1": "DAN",
        "atleta2": "ARTHUR",
        "reservas": [
          "PEDRO"
        ],
        "cidades": [
          "ITACARÉ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "2e7d6908-3baa-4562-9b74-ab59d3e0a129",
        "posicao": "3º",
        "rotulo": "3º · PEDRO E JOTA Z/ RONALD · UBATÃ",
        "atleta1": "PEDRO",
        "atleta2": "JOTA Z",
        "reservas": [
          "RONALD"
        ],
        "cidades": [
          "UBATÃ"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "4b1db640-ea1d-4f4e-8c2f-84fb4669d94d",
        "posicao": "4º",
        "rotulo": "4º · KAUANZINHO E SECO · BARRA GRANDE",
        "atleta1": "KAUANZINHO",
        "atleta2": "SECO",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "475c4ee0-8e8d-45c0-b916-65f6244df49e",
        "posicao": "5º",
        "rotulo": "5º · RYAN/ PEDRO HENRIQUE E CAIO · ILHÉUS",
        "atleta1": "RYAN",
        "atleta2": "CAIO",
        "reservas": [
          "PEDRO HENRIQUE"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "3c4490cb-0ae1-4f13-b5ae-aac642744f49",
        "posicao": "6º",
        "rotulo": "6º · DAVI E MARRONE/ ISAQUE · UBAITABA",
        "atleta1": "DAVI",
        "atleta2": "MARRONE",
        "reservas": [
          "ISAQUE"
        ],
        "cidades": [
          "UBAITABA"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "cf60b0d3-ca3a-4ad7-a24a-f98e0b486c6c",
        "posicao": "7º",
        "rotulo": "7º · BOLOTA/ SAMUEL · UBATÃ/ CAMAÇARI",
        "atleta1": "BOLOTA",
        "atleta2": "",
        "reservas": [
          "SAMUEL"
        ],
        "cidades": [
          "UBATÃ",
          "CAMAÇARI"
        ],
        "exemplo": false,
        "jaInscrita": false
      },
      {
        "id": "225faec4-9d08-4484-b865-ed4ddda21e64",
        "posicao": "8º",
        "rotulo": "8º · ARTHUR E LELEO/ NICOLAS · ILHÉUS",
        "atleta1": "ARTHUR",
        "atleta2": "LELEO",
        "reservas": [
          "NICOLAS"
        ],
        "cidades": [
          "ILHÉUS"
        ],
        "exemplo": false,
        "jaInscrita": false
      }
    ]
  },
  "rankingExemplo": {
    "avancado": [
      {
        "id": "exemplo-avancado-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-avancado-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-avancado-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-avancado-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-avancado-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-avancado-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-avancado-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-avancado-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "ouro": [
      {
        "id": "exemplo-ouro-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-ouro-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-ouro-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-ouro-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-ouro-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-ouro-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-ouro-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-ouro-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "prata": [
      {
        "id": "exemplo-prata-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-prata-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-prata-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-prata-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-prata-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-prata-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-prata-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-prata-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "misto-c": [
      {
        "id": "exemplo-misto-c-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-misto-c-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-misto-c-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-misto-c-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-misto-c-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-misto-c-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-misto-c-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-misto-c-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "feminino": [
      {
        "id": "exemplo-feminino-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-feminino-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-feminino-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-feminino-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-feminino-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-feminino-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-feminino-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-feminino-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "sub19": [
      {
        "id": "exemplo-sub19-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-sub19-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-sub19-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-sub19-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-sub19-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-sub19-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-sub19-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-sub19-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ],
    "kids": [
      {
        "id": "exemplo-kids-1",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "1º",
        "rotulo": "1º · EXEMPLO LUNA E EXEMPLO MAIA · ITACARÉ",
        "atleta1": "EXEMPLO LUNA",
        "atleta2": "EXEMPLO MAIA",
        "reservas": [],
        "cidades": [
          "ITACARÉ"
        ]
      },
      {
        "id": "exemplo-kids-2",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "2º",
        "rotulo": "2º · EXEMPLO CAIO E EXEMPLO DANI · ILHÉUS",
        "atleta1": "EXEMPLO CAIO",
        "atleta2": "EXEMPLO DANI",
        "reservas": [],
        "cidades": [
          "ILHÉUS"
        ]
      },
      {
        "id": "exemplo-kids-3",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "3º",
        "rotulo": "3º · EXEMPLO NINA E EXEMPLO BEL/SOL · UBATÃ",
        "atleta1": "EXEMPLO NINA",
        "atleta2": "EXEMPLO BEL",
        "reservas": [
          "SOL"
        ],
        "cidades": [
          "UBATÃ"
        ]
      },
      {
        "id": "exemplo-kids-4",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "4º",
        "rotulo": "4º · EXEMPLO TEO E EXEMPLO IAIÁ · ITABUNA",
        "atleta1": "EXEMPLO TEO",
        "atleta2": "EXEMPLO IAIÁ",
        "reservas": [],
        "cidades": [
          "ITABUNA"
        ]
      },
      {
        "id": "exemplo-kids-5",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "5º",
        "rotulo": "5º · EXEMPLO LIA E EXEMPLO OTTO · CANAVIEIRAS",
        "atleta1": "EXEMPLO LIA",
        "atleta2": "EXEMPLO OTTO",
        "reservas": [],
        "cidades": [
          "CANAVIEIRAS"
        ]
      },
      {
        "id": "exemplo-kids-6",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "6º",
        "rotulo": "6º · EXEMPLO KIKO E EXEMPLO MEL · BARRA GRANDE",
        "atleta1": "EXEMPLO KIKO",
        "atleta2": "EXEMPLO MEL",
        "reservas": [],
        "cidades": [
          "BARRA GRANDE"
        ]
      },
      {
        "id": "exemplo-kids-7",
        "exemplo": true,
        "jaInscrita": false,
        "posicao": "7º",
        "rotulo": "7º · EXEMPLO ANNA E EXEMPLO RUY · PORTO SEGURO",
        "atleta1": "EXEMPLO ANNA",
        "atleta2": "EXEMPLO RUY",
        "reservas": [],
        "cidades": [
          "PORTO SEGURO"
        ]
      },
      {
        "id": "exemplo-kids-8",
        "exemplo": true,
        "jaInscrita": true,
        "posicao": "8º",
        "rotulo": "8º · EXEMPLO VAL E EXEMPLO BOB · COARACI",
        "atleta1": "EXEMPLO VAL",
        "atleta2": "EXEMPLO BOB",
        "reservas": [],
        "cidades": [
          "COARACI"
        ]
      }
    ]
  },
  "rankingNota": "A lista real foi copiada do formulário público de inscrição em portalr2sports.vercel.app no dia 9 de dezembro de 2026. O site mostra, em cada categoria, as duplas classificadas — a mesma quantidade do teto de vagas. Não é um ranking completo de temporada: a página /ranking do site atual diz apenas “Em breve”.",
  "campeonatos": [
    {
      "id": "sanport-itacare-2026",
      "exemplo": false,
      "nome": "Circuito Regional Sanport de Futevôlei",
      "status": "abertas",
      "dataCurta": "18–19 dez 2026",
      "dataLonga": "18 a 19 de dezembro de 2026",
      "inscricoes": "30 de novembro, às 8h, até 12 de dezembro, às 23h59",
      "inicio": "8h30",
      "cidade": "Itacaré (BA)",
      "local": "Orla",
      "resumo": "Etapa real publicada no site atual da R2. As vagas restantes abaixo são exemplo: o teto de cada categoria é o real.",
      "imagem": "assets/fotos/9a-etapa-coaraci-ouro-jogador-aplaudindo.webp",
      "imagemAlt": "Atleta de uniforme dourado aplaudindo na areia. Foto da 9ª etapa em Coaraci, categoria Ouro, no site atual da R2. Não é uma foto da Orla de Itacaré.",
      "imagemLegenda": "9ª etapa · Coaraci · Ouro",
      "vagasRestantesExemplo": {
        "avancado": 3,
        "ouro": 5,
        "prata": 9,
        "misto-c": 11,
        "feminino": 2,
        "sub19": 7,
        "kids": 0
      }
    },
    {
      "id": "exemplo-mare-2027",
      "exemplo": true,
      "nome": "Copa Exemplo da Maré",
      "status": "abertas",
      "dataCurta": "14–15 mar 2027",
      "dataLonga": "14 a 15 de março de 2027",
      "inscricoes": "1º de fevereiro de 2027 até 10 de março de 2027",
      "inicio": "8h",
      "cidade": "Itacaré (BA)",
      "local": "Praia da Concha (exemplo)",
      "resumo": "Campeonato fictício, com inscrições abertas, para mostrar um segundo card. Duplas, local e datas não são da R2.",
      "imagem": "",
      "imagemAlt": "",
      "imagemLegenda": "",
      "vagasRestantesExemplo": {
        "avancado": 6,
        "ouro": 10,
        "prata": 14,
        "misto-c": 12,
        "feminino": 5,
        "sub19": 9,
        "kids": 4
      }
    },
    {
      "id": "exemplo-verao-2026",
      "exemplo": true,
      "nome": "Desafio Exemplo de Verão",
      "status": "encerradas",
      "dataCurta": "8–9 fev 2026",
      "dataLonga": "8 a 9 de fevereiro de 2026",
      "inscricoes": "Encerradas",
      "inicio": "9h",
      "cidade": "Ilhéus (BA)",
      "local": "Arena Exemplo",
      "resumo": "Campeonato fictício já encerrado, para mostrar o estado bloqueado. Nada aqui aconteceu com a R2.",
      "imagem": "",
      "imagemAlt": "",
      "imagemLegenda": "",
      "vagasRestantesExemplo": {
        "avancado": 0,
        "ouro": 0,
        "prata": 0,
        "misto-c": 0,
        "feminino": 0,
        "sub19": 0,
        "kids": 0
      }
    }
  ]
};
