/* Taxa, teto de vagas e gateway. O resto do conteúdo fica em js/data.js. */
window.R2_CONFIG = {
  taxaCentavos: 7000,
  gatewayPadrao: "mercadopago",
  gateways: [
    {
      id: "mercadopago",
      nome: "Mercado Pago",
      texto:
        "Em produção, a R2 criaria uma cobrança Pix pela API do Mercado Pago no momento da inscrição. O QR e o copia-e-cola viriam da resposta — não de um comprovante colado no WhatsApp. Quando o Pix é pago, o Mercado Pago envia um webhook de pagamento aprovado. O servidor marca a dupla como paga e segura a vaga sozinho."
    },
    {
      id: "asaas",
      nome: "Asaas",
      texto:
        "Em produção, a R2 criaria uma cobrança com billingType PIX na API da Asaas. A resposta traz o payload do copia-e-cola e a imagem do QR. O webhook PAYMENT_RECEIVED (ou PAYMENT_CONFIRMED) avisa o servidor. A vaga é reservada na hora, sem a R2 conferir comprovante."
    }
  ],
  categorias: [
    { id: "avancado", nome: "Avançado", vagas: 8, descricao: "Duplas classificadas" },
    { id: "ouro", nome: "Intermediário Ouro", vagas: 12, descricao: "Duplas classificadas" },
    { id: "prata", nome: "Intermediário Prata", vagas: 16, descricao: "Duplas classificadas" },
    { id: "misto-c", nome: "Misto C", vagas: 16, descricao: "Duplas classificadas" },
    { id: "feminino", nome: "Feminino", vagas: 8, descricao: "Duplas classificadas" },
    { id: "sub19", nome: "Sub19", vagas: 16, descricao: "Duplas classificadas" },
    { id: "kids", nome: "Kids", vagas: 8, descricao: "Duplas classificadas" }
  ]
};
