import type { Locale } from '@/i18n/config'

export const STORE_LEGAL_SLUGS = [
  'seller',
  'shipping',
  'returns',
  'warranties',
  'terms',
  'privacy',
  'cookies',
  'disputes',
] as const

export type StoreLegalSlug = (typeof STORE_LEGAL_SLUGS)[number]

export function isStoreLegalSlug(value: string): value is StoreLegalSlug {
  return (STORE_LEGAL_SLUGS as readonly string[]).includes(value)
}

type LegalSection = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

export type StoreLegalPage = {
  slug: StoreLegalSlug
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  updated: string
  sections: LegalSection[]
}

type LegalBundle = Record<StoreLegalSlug, StoreLegalPage>

const PT: LegalBundle = {
  seller: {
    slug: 'seller',
    metaTitle: 'Entidade vendedora — Padel1 Store',
    metaDescription:
      'Identificação do vendedor da Padel1 Store: contactos, morada e informação comercial.',
    eyebrow: 'Confiança',
    title: 'Entidade vendedora',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'Quem vende',
        paragraphs: [
          'A Padel1 Store (store.padel1.app) é a loja oficial de equipamento, nutrição e conteúdos digitais para jogadores Padel1, operada no âmbito da actividade comercial Padel1 / SportsEvents.',
          'Marca comercial: Padel1 Store · Powered by padel1.app.',
        ],
      },
      {
        title: 'Contactos',
        bullets: [
          'Email loja: store@padel1.app',
          'Email geral Padel1: info@padel1.app',
          'Telefone / WhatsApp: +351 969 365 059',
          'Website loja: https://store.padel1.app',
          'App / plataforma: https://padel1.app',
        ],
      },
      {
        title: 'Morada operacional',
        paragraphs: [
          'Rua Leonardo Coimbra 1, 8200-112 Albufeira, Portugal.',
          'Levantamento gratuito (Free Local Pickup) disponível em torneios Padel1 / Algarve, mediante combinação após pagamento.',
        ],
      },
      {
        title: 'Identificação fiscal',
        paragraphs: [
          'Para faturação e pedidos de identificação fiscal do vendedor, contacte store@padel1.app. Os dados fiscais necessários à fatura são confirmados no checkout e no recibo Stripe.',
        ],
      },
    ],
  },
  shipping: {
    slug: 'shipping',
    metaTitle: 'Envios e custos — Padel1 Store',
    metaDescription:
      'Opções de envio, prazos e custos da Padel1 Store em Portugal, Espanha e UE.',
    eyebrow: 'Envios',
    title: 'Envios e custos',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'Produtos digitais',
        paragraphs: [
          'Guias, ebooks e conteúdos digitais são entregues de imediato após confirmação do pagamento (link / acesso por email).',
        ],
      },
      {
        title: 'Levantamento local',
        paragraphs: [
          'Free Local Pickup at Padel1 Tournaments / Algarve — sem custo de envio. Combinamos o levantamento consigo após o pagamento.',
        ],
      },
      {
        title: 'Envio físico — prazos e preços indicativos',
        bullets: [
          'Portugal continental: standard 3–5 dias úteis (4,95 €); expresso 1–2 dias (9,95 €); grátis a partir de 100 €.',
          'Portugal — ilhas: standard 5–7 dias úteis (9,95 €); grátis a partir de 100 €.',
          'Espanha: standard 4–7 dias úteis (7,95 €); expresso 1–2 dias (14,95 €); grátis a partir de 100 €.',
          'Restante UE: standard 7–10 dias úteis (14,95 €).',
          'Resto do mundo: sob consulta / standard 7–10+ dias (24,95 €).',
        ],
      },
      {
        title: 'Notas',
        paragraphs: [
          'Os prazos são estimativas em dias úteis após expedição e podem variar com transportadora, alfândegas (fora da UE) e stock. O custo exacto é apresentado no checkout antes do pagamento.',
        ],
      },
    ],
  },
  returns: {
    slug: 'returns',
    metaTitle: 'Devoluções — Padel1 Store',
    metaDescription:
      'Política de devoluções e direito de livre resolução na Padel1 Store.',
    eyebrow: 'Devoluções',
    title: 'Devoluções',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'Direito de livre resolução',
        paragraphs: [
          'Nos termos da lei portuguesa e da Directiva UE de consumo, o consumidor tem, em regra, 14 dias de calendário para desistir de compras à distância, sem necessidade de indicar motivo, contados desde a recepção do bem (ou da celebração do contrato para conteúdos digitais, quando aplicável).',
        ],
      },
      {
        title: 'Como pedir uma devolução',
        bullets: [
          'Escreva para store@padel1.app com o número da encomenda e o motivo (opcional).',
          'Devolva o produto em estado adequado, com embalagem e acessórios sempre que possível.',
          'Após recepção e verificação, processamos o reembolso pelo mesmo meio de pagamento (Stripe), nos prazos legais.',
        ],
      },
      {
        title: 'Excepções',
        paragraphs: [
          'Produtos digitais já descarregados ou acedidos após consentimento expresso de execução imediata podem ficar excluídos do direito de desistência, nos termos legais. Produtos selados de higiene/saúde abertos e bens personalizados podem não ser elegíveis. Contacte-nos se tiver dúvidas.',
        ],
      },
    ],
  },
  warranties: {
    slug: 'warranties',
    metaTitle: 'Garantias — Padel1 Store',
    metaDescription:
      'Garantia legal de conformidade e apoio pós-venda na Padel1 Store.',
    eyebrow: 'Garantias',
    title: 'Garantias',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'Garantia legal',
        paragraphs: [
          'Os bens de consumo beneficiam da garantia legal de conformidade prevista na lei portuguesa / UE. Em caso de falta de conformidade, o consumidor pode solicitar reparação, substituição, redução de preço ou resolução do contrato, nos termos aplicáveis.',
        ],
      },
      {
        title: 'Como activar apoio',
        bullets: [
          'Contacte store@padel1.app com fotos/descrição do problema e o número da encomenda.',
          'Para produtos de marca de terceiros, podemos encaminhar para o serviço pós-venda do fabricante quando for a via mais rápida.',
        ],
      },
      {
        title: 'Digitais',
        paragraphs: [
          'Conteúdos digitais devem ser acessíveis conforme descrito na ficha. Se o download ou o acesso falhar, reenviamos o link ou disponibilizamos alternativa equivalente sem custo adicional.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    metaTitle: 'Condições gerais — Padel1 Store',
    metaDescription:
      'Condições gerais de venda e utilização da Padel1 Store.',
    eyebrow: 'Legal',
    title: 'Condições gerais',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: '1. Objecto',
        paragraphs: [
          'Estas condições regulam a compra de produtos físicos e digitais na Padel1 Store (store.padel1.app) e o uso dos conteúdos associados.',
        ],
      },
      {
        title: '2. Encomendas e pagamento',
        bullets: [
          'Os preços são apresentados em euros e incluem IVA quando aplicável, salvo indicação em contrário.',
          'O pagamento é processado de forma segura via Stripe. A encomenda só é confirmada após autorização do pagamento.',
          'Reservamo-nos o direito de recusar ou cancelar encomendas em caso de erro manifesto de preço, stock ou suspeita de fraude, com reembolso integral se o pagamento já tiver sido cobrado.',
        ],
      },
      {
        title: '3. Entrega',
        paragraphs: [
          'Prazos e custos de envio constam da página «Envios e custos» e são confirmados no checkout. Digitais: entrega imediata após pagamento.',
        ],
      },
      {
        title: '4. Propriedade intelectual',
        paragraphs: [
          'Marcas Padel1, conteúdos da loja e materiais digitais são protegidos. É proibida a redistribuição não autorizada de ficheiros digitais.',
        ],
      },
      {
        title: '5. Lei aplicável',
        paragraphs: [
          'Salvo disposição imperativa em contrário, aplica-se a lei portuguesa. Para litígios de consumo, consulte a página «Resolução de litígios».',
        ],
      },
      {
        title: '6. Contacto',
        paragraphs: [
          'store@padel1.app · +351 969 365 059 · Rua Leonardo Coimbra 1, 8200-112 Albufeira',
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    metaTitle: 'Privacidade — Padel1 Store',
    metaDescription:
      'Como a Padel1 Store trata dados pessoais de clientes e visitantes.',
    eyebrow: 'Privacidade',
    title: 'Política de privacidade',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: '1. Responsável',
        paragraphs: [
          'O tratamento de dados da loja é feito no âmbito da Padel1 Store / Padel1. Contacto: store@padel1.app (loja) e info@padel1.app (geral).',
        ],
      },
      {
        title: '2. Dados que recolhemos',
        bullets: [
          'Dados de encomenda: nome, email, telefone, morada, NIF (opcional), notas.',
          'Dados de pagamento: tratados pelo Stripe (não armazenamos o número completo do cartão).',
          'Dados técnicos: cookies essenciais, logs de segurança e, com consentimento, análise/marketing.',
        ],
      },
      {
        title: '3. Finalidades',
        bullets: [
          'Processar e entregar encomendas (execução do contrato).',
          'Apoio ao cliente e comunicações sobre a encomenda.',
          'Cumprir obrigações legais (faturação, contabilidade).',
          'Melhorar a loja e campanhas — apenas com consentimento quando exigido.',
        ],
      },
      {
        title: '4. Conservação e direitos',
        paragraphs: [
          'Conservamos os dados pelo tempo necessário às finalidades e prazos legais. Pode solicitar acesso, retificação, apagamento, limitação ou oposição através de store@padel1.app. Tem ainda o direito de apresentar reclamação à CNPD (Portugal).',
        ],
      },
      {
        title: '5. Cookies',
        paragraphs: [
          'Consulte a página «Cookies» e o banner de preferências no rodapé da loja.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    metaTitle: 'Cookies — Padel1 Store',
    metaDescription:
      'Informação sobre cookies e preferências de consentimento na Padel1 Store.',
    eyebrow: 'Cookies',
    title: 'Cookies',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'O que utilizamos',
        paragraphs: [
          'Utilizamos cookies e tecnologias semelhantes em três categorias: (1) Essenciais — necessários ao funcionamento da loja (idioma, carrinho, segurança), sempre activos; (2) Análise — medição agregada, só com consentimento; (3) Marketing — campanhas, só com consentimento.',
        ],
      },
      {
        title: 'Gerir preferências',
        paragraphs: [
          'Pode aceitar, recusar ou personalizar categorias não essenciais no banner de cookies, ou reabrir as preferências através da hiperligação «Cookies» no rodapé da loja.',
        ],
      },
      {
        title: 'Mais informação',
        paragraphs: [
          'Detalhes sobre privacidade: página «Privacidade». Dúvidas: store@padel1.app.',
        ],
      },
    ],
  },
  disputes: {
    slug: 'disputes',
    metaTitle: 'Resolução de litígios — Padel1 Store',
    metaDescription:
      'Como resolver litígios de consumo com a Padel1 Store (RAL / ODR).',
    eyebrow: 'Litígios',
    title: 'Resolução de litígios',
    updated: 'Última atualização: dezembro 2026',
    sections: [
      {
        title: 'Primeiro contacto',
        paragraphs: [
          'Em caso de problema com uma encomenda, contacte primeiro store@padel1.app ou +351 969 365 059. Procuramos resolver de forma rápida e amigável.',
        ],
      },
      {
        title: 'Resolução alternativa de litígios (RAL)',
        paragraphs: [
          'O consumidor pode recorrer a entidades de resolução alternativa de litígios de consumo. Em Portugal, a lista de entidades RAL está disponível em https://www.consumidor.gov.pt. Pode também utilizar a plataforma europeia de resolução de litígios em linha (ODR): https://ec.europa.eu/consumers/odr.',
        ],
      },
      {
        title: 'Lei e foro',
        paragraphs: [
          'Salvo disposição imperativa em contrário, aplica-se a lei portuguesa. Nada nestas informações limita os direitos legais imperativos do consumidor.',
        ],
      },
    ],
  },
}

const EN: LegalBundle = {
  seller: {
    slug: 'seller',
    metaTitle: 'Selling entity — Padel1 Store',
    metaDescription:
      'Seller identification for Padel1 Store: contacts, address and commercial information.',
    eyebrow: 'Trust',
    title: 'Selling entity',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Who sells',
        paragraphs: [
          'Padel1 Store (store.padel1.app) is the official shop for gear, nutrition and digital content for Padel1 players, operated within the Padel1 / SportsEvents commercial activity.',
          'Trading name: Padel1 Store · Powered by padel1.app.',
        ],
      },
      {
        title: 'Contacts',
        bullets: [
          'Store email: store@padel1.app',
          'Padel1 general email: info@padel1.app',
          'Phone / WhatsApp: +351 969 365 059',
          'Store website: https://store.padel1.app',
          'App / platform: https://padel1.app',
        ],
      },
      {
        title: 'Operational address',
        paragraphs: [
          'Rua Leonardo Coimbra 1, 8200-112 Albufeira, Portugal.',
          'Free Local Pickup is available at Padel1 Tournaments / Algarve, arranged after payment.',
        ],
      },
      {
        title: 'Tax identification',
        paragraphs: [
          'For invoicing and seller tax ID requests, email store@padel1.app. Tax details needed for your invoice are confirmed at checkout and on the Stripe receipt.',
        ],
      },
    ],
  },
  shipping: {
    slug: 'shipping',
    metaTitle: 'Shipping & costs — Padel1 Store',
    metaDescription:
      'Shipping options, timelines and costs for Padel1 Store in Portugal, Spain and the EU.',
    eyebrow: 'Shipping',
    title: 'Shipping & costs',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Digital products',
        paragraphs: [
          'Guides, ebooks and digital content are delivered immediately after payment confirmation (link / access by email).',
        ],
      },
      {
        title: 'Local pickup',
        paragraphs: [
          'Free Local Pickup at Padel1 Tournaments / Algarve — no shipping fee. We arrange pickup with you after payment.',
        ],
      },
      {
        title: 'Physical shipping — indicative times & prices',
        bullets: [
          'Mainland Portugal: standard 3–5 business days (€4.95); express 1–2 days (€9.95); free from €100.',
          'Portugal — islands: standard 5–7 business days (€9.95); free from €100.',
          'Spain: standard 4–7 business days (€7.95); express 1–2 days (€14.95); free from €100.',
          'Rest of EU: standard 7–10 business days (€14.95).',
          'Rest of world: on request / standard 7–10+ days (€24.95).',
        ],
      },
      {
        title: 'Notes',
        paragraphs: [
          'Timelines are estimates in business days after dispatch and may vary with carrier, customs (outside the EU) and stock. The exact cost is shown at checkout before payment.',
        ],
      },
    ],
  },
  returns: {
    slug: 'returns',
    metaTitle: 'Returns — Padel1 Store',
    metaDescription:
      'Returns policy and withdrawal rights for Padel1 Store purchases.',
    eyebrow: 'Returns',
    title: 'Returns',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Right of withdrawal',
        paragraphs: [
          'Under Portuguese law and the EU consumer directive, consumers generally have 14 calendar days to withdraw from distance purchases without giving a reason, counted from receipt of the goods (or from contract conclusion for digital content, where applicable).',
        ],
      },
      {
        title: 'How to request a return',
        bullets: [
          'Email store@padel1.app with your order number and reason (optional).',
          'Return the product in a suitable condition, with packaging and accessories whenever possible.',
          'After receipt and checks, we refund via the same payment method (Stripe) within legal timelines.',
        ],
      },
      {
        title: 'Exceptions',
        paragraphs: [
          'Digital products already downloaded or accessed after express consent to immediate performance may be excluded from withdrawal under applicable law. Opened sealed hygiene/health products and personalised goods may not be eligible. Contact us if unsure.',
        ],
      },
    ],
  },
  warranties: {
    slug: 'warranties',
    metaTitle: 'Warranties — Padel1 Store',
    metaDescription:
      'Legal conformity warranty and after-sales support at Padel1 Store.',
    eyebrow: 'Warranties',
    title: 'Warranties',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'Legal warranty',
        paragraphs: [
          'Consumer goods benefit from the legal conformity warranty under Portuguese / EU law. If goods are not in conformity, you may request repair, replacement, price reduction or contract termination as applicable.',
        ],
      },
      {
        title: 'How to get support',
        bullets: [
          'Email store@padel1.app with photos/description and your order number.',
          'For third-party brands, we may route you to the manufacturer’s after-sales service when that is fastest.',
        ],
      },
      {
        title: 'Digital',
        paragraphs: [
          'Digital content must be accessible as described on the product page. If download or access fails, we resend the link or provide an equivalent alternative at no extra cost.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    metaTitle: 'General terms — Padel1 Store',
    metaDescription: 'General terms of sale and use for Padel1 Store.',
    eyebrow: 'Legal',
    title: 'General terms & conditions',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: '1. Scope',
        paragraphs: [
          'These terms govern purchases of physical and digital products on Padel1 Store (store.padel1.app) and use of related content.',
        ],
      },
      {
        title: '2. Orders & payment',
        bullets: [
          'Prices are shown in euros and include VAT where applicable, unless stated otherwise.',
          'Payment is processed securely via Stripe. Orders are confirmed only after payment authorisation.',
          'We may refuse or cancel orders in case of obvious pricing/stock errors or suspected fraud, with a full refund if payment was already taken.',
        ],
      },
      {
        title: '3. Delivery',
        paragraphs: [
          'Shipping times and costs are on the “Shipping & costs” page and confirmed at checkout. Digital: immediate delivery after payment.',
        ],
      },
      {
        title: '4. Intellectual property',
        paragraphs: [
          'Padel1 brands, store content and digital materials are protected. Unauthorised redistribution of digital files is prohibited.',
        ],
      },
      {
        title: '5. Governing law',
        paragraphs: [
          'Unless mandatory rules provide otherwise, Portuguese law applies. For consumer disputes, see “Dispute resolution”.',
        ],
      },
      {
        title: '6. Contact',
        paragraphs: [
          'store@padel1.app · +351 969 365 059 · Rua Leonardo Coimbra 1, 8200-112 Albufeira',
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    metaTitle: 'Privacy — Padel1 Store',
    metaDescription:
      'How Padel1 Store processes personal data of customers and visitors.',
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: '1. Controller',
        paragraphs: [
          'Store data processing is carried out within Padel1 Store / Padel1. Contact: store@padel1.app (store) and info@padel1.app (general).',
        ],
      },
      {
        title: '2. Data we collect',
        bullets: [
          'Order data: name, email, phone, address, tax ID (optional), notes.',
          'Payment data: processed by Stripe (we do not store full card numbers).',
          'Technical data: essential cookies, security logs and, with consent, analytics/marketing.',
        ],
      },
      {
        title: '3. Purposes',
        bullets: [
          'Process and deliver orders (contract performance).',
          'Customer support and order communications.',
          'Meet legal obligations (invoicing, accounting).',
          'Improve the store and campaigns — only with consent when required.',
        ],
      },
      {
        title: '4. Retention & rights',
        paragraphs: [
          'We keep data as long as needed for the purposes above and legal deadlines. You may request access, rectification, erasure, restriction or objection via store@padel1.app. You may also lodge a complaint with CNPD (Portugal).',
        ],
      },
      {
        title: '5. Cookies',
        paragraphs: [
          'See the “Cookies” page and the preferences banner in the store footer.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    metaTitle: 'Cookies — Padel1 Store',
    metaDescription:
      'Cookie information and consent preferences for Padel1 Store.',
    eyebrow: 'Cookies',
    title: 'Cookies',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'What we use',
        paragraphs: [
          'We use cookies and similar technologies in three categories: (1) Essential — required for the store (language, cart, security), always on; (2) Analytics — aggregated measurement, only with consent; (3) Marketing — campaigns, only with consent.',
        ],
      },
      {
        title: 'Manage preferences',
        paragraphs: [
          'You can accept, reject or customise non-essential categories in the cookie banner, or reopen preferences via the “Cookies” link in the store footer.',
        ],
      },
      {
        title: 'More information',
        paragraphs: [
          'Privacy details: “Privacy” page. Questions: store@padel1.app.',
        ],
      },
    ],
  },
  disputes: {
    slug: 'disputes',
    metaTitle: 'Dispute resolution — Padel1 Store',
    metaDescription:
      'How to resolve consumer disputes with Padel1 Store (ADR / ODR).',
    eyebrow: 'Disputes',
    title: 'Dispute resolution',
    updated: 'Last updated: December 2026',
    sections: [
      {
        title: 'First contact',
        paragraphs: [
          'If you have an order issue, contact store@padel1.app or +351 969 365 059 first. We aim to resolve matters quickly and amicably.',
        ],
      },
      {
        title: 'Alternative dispute resolution (ADR)',
        paragraphs: [
          'Consumers may use alternative dispute resolution bodies. In Portugal, the ADR list is at https://www.consumidor.gov.pt. You may also use the EU Online Dispute Resolution platform: https://ec.europa.eu/consumers/odr.',
        ],
      },
      {
        title: 'Law & venue',
        paragraphs: [
          'Unless mandatory rules provide otherwise, Portuguese law applies. Nothing here limits consumers’ mandatory legal rights.',
        ],
      },
    ],
  },
}


const ES: LegalBundle = {
  seller: {
    slug: 'seller',
    metaTitle: 'Entidad vendedora — Padel1 Store',
    metaDescription:
      'Identificación del vendedor de Padel1 Store: contactos, dirección e información comercial.',
    eyebrow: 'Confianza',
    title: 'Entidad vendedora',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Quién vende',
        paragraphs: [
          'Padel1 Store (store.padel1.app) es la tienda oficial de equipamiento, nutrición y contenido digital para jugadores Padel1, operada en el ámbito de la actividad comercial Padel1 / SportsEvents.',
          'Nombre comercial: Padel1 Store · Powered by padel1.app.',
        ],
      },
      {
        title: 'Contactos',
        bullets: [
          'Email tienda: store@padel1.app',
          'Email general Padel1: info@padel1.app',
          'Teléfono / WhatsApp: +351 969 365 059',
          'Web tienda: https://store.padel1.app',
          'App / plataforma: https://padel1.app',
        ],
      },
      {
        title: 'Dirección operativa',
        paragraphs: [
          'Rua Leonardo Coimbra 1, 8200-112 Albufeira, Portugal.',
          'Free Local Pickup disponible en torneos Padel1 / Algarve, previa coordinación tras el pago.',
        ],
      },
      {
        title: 'Identificación fiscal',
        paragraphs: [
          'Para facturación y solicitudes de identificación fiscal del vendedor, escribe a store@padel1.app. Los datos fiscales necesarios para la factura se confirman en el checkout y en el recibo Stripe.',
        ],
      },
    ],
  },
  shipping: {
    slug: 'shipping',
    metaTitle: 'Envíos y costes — Padel1 Store',
    metaDescription:
      'Opciones de envío, plazos y costes de Padel1 Store en Portugal, España y la UE.',
    eyebrow: 'Envíos',
    title: 'Envíos y costes',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Productos digitales',
        paragraphs: [
          'Guías, ebooks y contenidos digitales se entregan de inmediato tras la confirmación del pago (enlace / acceso por email).',
        ],
      },
      {
        title: 'Recogida local',
        paragraphs: [
          'Free Local Pickup at Padel1 Tournaments / Algarve — sin coste de envío. Coordinamos la recogida contigo tras el pago.',
        ],
      },
      {
        title: 'Envío físico — plazos y precios orientativos',
        bullets: [
          'Portugal continental: estándar 3–5 días laborables (4,95 €); express 1–2 días (9,95 €); gratis desde 100 €.',
          'Portugal — islas: estándar 5–7 días laborables (9,95 €); gratis desde 100 €.',
          'España: estándar 4–7 días laborables (7,95 €); express 1–2 días (14,95 €); gratis desde 100 €.',
          'Resto de la UE: estándar 7–10 días laborables (14,95 €).',
          'Resto del mundo: bajo consulta / estándar 7–10+ días (24,95 €).',
        ],
      },
      {
        title: 'Notas',
        paragraphs: [
          'Los plazos son estimaciones en días laborables tras la expedición y pueden variar según transportista, aduanas (fuera de la UE) y stock. El coste exacto se muestra en el checkout antes del pago.',
        ],
      },
    ],
  },
  returns: {
    slug: 'returns',
    metaTitle: 'Devoluciones — Padel1 Store',
    metaDescription:
      'Política de devoluciones y derecho de desistimiento en Padel1 Store.',
    eyebrow: 'Devoluciones',
    title: 'Devoluciones',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Derecho de desistimiento',
        paragraphs: [
          'Según la ley portuguesa y la directiva UE de consumo, el consumidor tiene, en general, 14 días naturales para desistir de compras a distancia sin indicar motivo, contados desde la recepción del bien (o desde la celebración del contrato para contenidos digitales, cuando proceda).',
        ],
      },
      {
        title: 'Cómo solicitar una devolución',
        bullets: [
          'Escribe a store@padel1.app con el número de pedido y el motivo (opcional).',
          'Devuelve el producto en estado adecuado, con embalaje y accesorios siempre que sea posible.',
          'Tras la recepción y verificación, reembolsamos por el mismo medio de pago (Stripe) en los plazos legales.',
        ],
      },
      {
        title: 'Excepciones',
        paragraphs: [
          'Los productos digitales ya descargados o accedidos tras consentimiento expreso de ejecución inmediata pueden quedar excluidos del desistimiento según la ley. Productos sellados de higiene/salud abiertos y bienes personalizados pueden no ser elegibles. Contáctanos si tienes dudas.',
        ],
      },
    ],
  },
  warranties: {
    slug: 'warranties',
    metaTitle: 'Garantías — Padel1 Store',
    metaDescription:
      'Garantía legal de conformidad y soporte posventa en Padel1 Store.',
    eyebrow: 'Garantías',
    title: 'Garantías',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Garantía legal',
        paragraphs: [
          'Los bienes de consumo disfrutan de la garantía legal de conformidad según la ley portuguesa / UE. Ante falta de conformidad, puedes solicitar reparación, sustitución, rebaja del precio o resolución del contrato, según proceda.',
        ],
      },
      {
        title: 'Cómo obtener soporte',
        bullets: [
          'Escribe a store@padel1.app con fotos/descripción y tu número de pedido.',
          'Para marcas de terceros, podemos derivarte al servicio posventa del fabricante cuando sea la vía más rápida.',
        ],
      },
      {
        title: 'Digital',
        paragraphs: [
          'El contenido digital debe ser accesible como se describe en la ficha. Si falla la descarga o el acceso, reenviamos el enlace o ofrecemos una alternativa equivalente sin coste adicional.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    metaTitle: 'Condiciones generales — Padel1 Store',
    metaDescription: 'Condiciones generales de venta y uso de Padel1 Store.',
    eyebrow: 'Legal',
    title: 'Condiciones generales',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: '1. Ámbito',
        paragraphs: [
          'Estas condiciones regulan la compra de productos físicos y digitales en Padel1 Store (store.padel1.app) y el uso de los contenidos asociados.',
        ],
      },
      {
        title: '2. Pedidos y pago',
        bullets: [
          'Los precios se muestran en euros e incluyen IVA cuando proceda, salvo indicación en contrario.',
          'El pago se procesa de forma segura vía Stripe. El pedido solo se confirma tras la autorización del pago.',
          'Podemos rechazar o cancelar pedidos ante errores evidentes de precio/stock o sospecha de fraude, con reembolso íntegro si el pago ya se cobró.',
        ],
      },
      {
        title: '3. Entrega',
        paragraphs: [
          'Los plazos y costes de envío están en la página «Envíos y costes» y se confirman en el checkout. Digital: entrega inmediata tras el pago.',
        ],
      },
      {
        title: '4. Propiedad intelectual',
        paragraphs: [
          'Las marcas Padel1, el contenido de la tienda y los materiales digitales están protegidos. Queda prohibida la redistribución no autorizada de archivos digitales.',
        ],
      },
      {
        title: '5. Ley aplicable',
        paragraphs: [
          'Salvo norma imperativa en contrario, se aplica la ley portuguesa. Para litigios de consumo, consulta «Resolución de litigios».',
        ],
      },
      {
        title: '6. Contacto',
        paragraphs: [
          'store@padel1.app · +351 969 365 059 · Rua Leonardo Coimbra 1, 8200-112 Albufeira',
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    metaTitle: 'Privacidad — Padel1 Store',
    metaDescription:
      'Cómo Padel1 Store trata los datos personales de clientes y visitantes.',
    eyebrow: 'Privacidad',
    title: 'Política de privacidad',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: '1. Responsable',
        paragraphs: [
          'El tratamiento de datos de la tienda se realiza en el ámbito de Padel1 Store / Padel1. Contacto: store@padel1.app (tienda) e info@padel1.app (general).',
        ],
      },
      {
        title: '2. Datos que recogemos',
        bullets: [
          'Datos de pedido: nombre, email, teléfono, dirección, NIF (opcional), notas.',
          'Datos de pago: tratados por Stripe (no almacenamos el número completo de la tarjeta).',
          'Datos técnicos: cookies esenciales, logs de seguridad y, con consentimiento, analítica/marketing.',
        ],
      },
      {
        title: '3. Finalidades',
        bullets: [
          'Procesar y entregar pedidos (ejecución del contrato).',
          'Soporte al cliente y comunicaciones del pedido.',
          'Cumplir obligaciones legales (facturación, contabilidad).',
          'Mejorar la tienda y campañas — solo con consentimiento cuando se exija.',
        ],
      },
      {
        title: '4. Conservación y derechos',
        paragraphs: [
          'Conservamos los datos el tiempo necesario para las finalidades anteriores y los plazos legales. Puedes solicitar acceso, rectificación, supresión, limitación u oposición vía store@padel1.app. También puedes presentar reclamación ante la CNPD (Portugal).',
        ],
      },
      {
        title: '5. Cookies',
        paragraphs: [
          'Consulta la página «Cookies» y el banner de preferencias en el pie de la tienda.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    metaTitle: 'Cookies — Padel1 Store',
    metaDescription:
      'Información sobre cookies y preferencias de consentimiento en Padel1 Store.',
    eyebrow: 'Cookies',
    title: 'Cookies',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Qué usamos',
        paragraphs: [
          'Usamos cookies y tecnologías similares en tres categorías: (1) Esenciales — necesarias para la tienda (idioma, carrito, seguridad), siempre activas; (2) Analítica — medición agregada, solo con consentimiento; (3) Marketing — campañas, solo con consentimiento.',
        ],
      },
      {
        title: 'Gestionar preferencias',
        paragraphs: [
          'Puedes aceptar, rechazar o personalizar categorías no esenciales en el banner de cookies, o reabrir las preferencias con el enlace «Cookies» del pie de la tienda.',
        ],
      },
      {
        title: 'Más información',
        paragraphs: [
          'Detalles de privacidad: página «Privacidad». Dudas: store@padel1.app.',
        ],
      },
    ],
  },
  disputes: {
    slug: 'disputes',
    metaTitle: 'Resolución de litigios — Padel1 Store',
    metaDescription:
      'Cómo resolver litigios de consumo con Padel1 Store (ADR / ODR).',
    eyebrow: 'Litigios',
    title: 'Resolución de litigios',
    updated: 'Última actualización: diciembre 2026',
    sections: [
      {
        title: 'Primer contacto',
        paragraphs: [
          'Si tienes un problema con un pedido, contacta primero store@padel1.app o +351 969 365 059. Buscamos resolver de forma rápida y amistosa.',
        ],
      },
      {
        title: 'Resolución alternativa de litigios (ADR)',
        paragraphs: [
          'Los consumidores pueden acudir a entidades de resolución alternativa de litigios. En Portugal, la lista ADR está en https://www.consumidor.gov.pt. También puedes usar la plataforma europea ODR: https://ec.europa.eu/consumers/odr.',
        ],
      },
      {
        title: 'Ley y foro',
        paragraphs: [
          'Salvo norma imperativa en contrario, se aplica la ley portuguesa. Nada aquí limita los derechos legales imperativos del consumidor.',
        ],
      },
    ],
  },
}

const FR: LegalBundle = {
  seller: {
    slug: 'seller',
    metaTitle: 'Entité vendeuse — Padel1 Store',
    metaDescription:
      'Identification du vendeur Padel1 Store : contacts, adresse et informations commerciales.',
    eyebrow: 'Confiance',
    title: 'Entité vendeuse',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Qui vend',
        paragraphs: [
          'Padel1 Store (store.padel1.app) est la boutique officielle d’équipement, de nutrition et de contenus numériques pour les joueurs Padel1, opérée dans le cadre de l’activité commerciale Padel1 / SportsEvents.',
          'Nom commercial : Padel1 Store · Powered by padel1.app.',
        ],
      },
      {
        title: 'Contacts',
        bullets: [
          'Email boutique : store@padel1.app',
          'Email général Padel1 : info@padel1.app',
          'Téléphone / WhatsApp : +351 969 365 059',
          'Site boutique : https://store.padel1.app',
          'App / plateforme : https://padel1.app',
        ],
      },
      {
        title: 'Adresse opérationnelle',
        paragraphs: [
          'Rua Leonardo Coimbra 1, 8200-112 Albufeira, Portugal.',
          'Free Local Pickup disponible lors des tournois Padel1 / Algarve, à convenir après paiement.',
        ],
      },
      {
        title: 'Identification fiscale',
        paragraphs: [
          'Pour la facturation et les demandes d’identification fiscale du vendeur, écrivez à store@padel1.app. Les données fiscales nécessaires à la facture sont confirmées au checkout et sur le reçu Stripe.',
        ],
      },
    ],
  },
  shipping: {
    slug: 'shipping',
    metaTitle: 'Livraisons et coûts — Padel1 Store',
    metaDescription:
      'Options de livraison, délais et coûts de Padel1 Store au Portugal, en Espagne et dans l’UE.',
    eyebrow: 'Livraison',
    title: 'Livraisons et coûts',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Produits numériques',
        paragraphs: [
          'Guides, ebooks et contenus numériques sont livrés immédiatement après confirmation du paiement (lien / accès par e-mail).',
        ],
      },
      {
        title: 'Retrait local',
        paragraphs: [
          'Free Local Pickup at Padel1 Tournaments / Algarve — sans frais de livraison. Nous organisons le retrait avec vous après paiement.',
        ],
      },
      {
        title: 'Livraison physique — délais et prix indicatifs',
        bullets: [
          'Portugal continental : standard 3–5 jours ouvrés (4,95 €) ; express 1–2 jours (9,95 €) ; gratuit à partir de 100 €.',
          'Portugal — îles : standard 5–7 jours ouvrés (9,95 €) ; gratuit à partir de 100 €.',
          'Espagne : standard 4–7 jours ouvrés (7,95 €) ; express 1–2 jours (14,95 €) ; gratuit à partir de 100 €.',
          'Reste de l’UE : standard 7–10 jours ouvrés (14,95 €).',
          'Reste du monde : sur demande / standard 7–10+ jours (24,95 €).',
        ],
      },
      {
        title: 'Notes',
        paragraphs: [
          'Les délais sont des estimations en jours ouvrés après expédition et peuvent varier selon le transporteur, les douanes (hors UE) et le stock. Le coût exact est affiché au checkout avant paiement.',
        ],
      },
    ],
  },
  returns: {
    slug: 'returns',
    metaTitle: 'Retours — Padel1 Store',
    metaDescription:
      'Politique de retours et droit de rétractation chez Padel1 Store.',
    eyebrow: 'Retours',
    title: 'Retours',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Droit de rétractation',
        paragraphs: [
          'Selon le droit portugais et la directive UE consommation, le consommateur dispose en principe de 14 jours calendaires pour se rétracter d’un achat à distance sans motif, à compter de la réception du bien (ou de la conclusion du contrat pour les contenus numériques, le cas échéant).',
        ],
      },
      {
        title: 'Comment demander un retour',
        bullets: [
          'Écrivez à store@padel1.app avec votre numéro de commande et le motif (optionnel).',
          'Retournez le produit en bon état, avec emballage et accessoires dans la mesure du possible.',
          'Après réception et contrôle, nous remboursons via le même moyen de paiement (Stripe) dans les délais légaux.',
        ],
      },
      {
        title: 'Exceptions',
        paragraphs: [
          'Les produits numériques déjà téléchargés ou consultés après consentement exprès à l’exécution immédiate peuvent être exclus de la rétractation selon la loi. Les produits d’hygiène/santé scellés ouverts et les biens personnalisés peuvent ne pas être éligibles. Contactez-nous en cas de doute.',
        ],
      },
    ],
  },
  warranties: {
    slug: 'warranties',
    metaTitle: 'Garanties — Padel1 Store',
    metaDescription:
      'Garantie légale de conformité et support après-vente chez Padel1 Store.',
    eyebrow: 'Garanties',
    title: 'Garanties',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Garantie légale',
        paragraphs: [
          'Les biens de consommation bénéficient de la garantie légale de conformité selon le droit portugais / UE. En cas de non-conformité, vous pouvez demander réparation, remplacement, réduction de prix ou résolution du contrat, selon le cas.',
        ],
      },
      {
        title: 'Obtenir de l’aide',
        bullets: [
          'Écrivez à store@padel1.app avec photos/description et votre numéro de commande.',
          'Pour les marques tierces, nous pouvons vous orienter vers le SAV du fabricant lorsque c’est plus rapide.',
        ],
      },
      {
        title: 'Numérique',
        paragraphs: [
          'Le contenu numérique doit être accessible comme décrit sur la fiche produit. Si le téléchargement ou l’accès échoue, nous renvoyons le lien ou proposons une alternative équivalente sans frais.',
        ],
      },
    ],
  },
  terms: {
    slug: 'terms',
    metaTitle: 'Conditions générales — Padel1 Store',
    metaDescription: 'Conditions générales de vente et d’utilisation de Padel1 Store.',
    eyebrow: 'Legal',
    title: 'Conditions générales',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: '1. Objet',
        paragraphs: [
          'Ces conditions régissent l’achat de produits physiques et numériques sur Padel1 Store (store.padel1.app) et l’usage des contenus associés.',
        ],
      },
      {
        title: '2. Commandes et paiement',
        bullets: [
          'Les prix sont indiqués en euros et incluent la TVA le cas échéant, sauf mention contraire.',
          'Le paiement est traité de façon sécurisée via Stripe. La commande n’est confirmée qu’après autorisation du paiement.',
          'Nous pouvons refuser ou annuler des commandes en cas d’erreur manifeste de prix/stock ou de soupçon de fraude, avec remboursement intégral si le paiement a déjà été encaissé.',
        ],
      },
      {
        title: '3. Livraison',
        paragraphs: [
          'Délais et coûts figurent sur la page « Livraisons et coûts » et sont confirmés au checkout. Numérique : livraison immédiate après paiement.',
        ],
      },
      {
        title: '4. Propriété intellectuelle',
        paragraphs: [
          'Les marques Padel1, le contenu de la boutique et les matériaux numériques sont protégés. La redistribution non autorisée de fichiers numériques est interdite.',
        ],
      },
      {
        title: '5. Droit applicable',
        paragraphs: [
          'Sauf disposition impérative contraire, le droit portugais s’applique. Pour les litiges de consommation, voir « Résolution des litiges ».',
        ],
      },
      {
        title: '6. Contact',
        paragraphs: [
          'store@padel1.app · +351 969 365 059 · Rua Leonardo Coimbra 1, 8200-112 Albufeira',
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    metaTitle: 'Confidentialité — Padel1 Store',
    metaDescription:
      'Comment Padel1 Store traite les données personnelles des clients et visiteurs.',
    eyebrow: 'Confidentialité',
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: '1. Responsable',
        paragraphs: [
          'Le traitement des données de la boutique est réalisé dans le cadre de Padel1 Store / Padel1. Contact : store@padel1.app (boutique) et info@padel1.app (général).',
        ],
      },
      {
        title: '2. Données collectées',
        bullets: [
          'Données de commande : nom, e-mail, téléphone, adresse, NIF (optionnel), notes.',
          'Données de paiement : traitées par Stripe (nous ne stockons pas le numéro complet de carte).',
          'Données techniques : cookies essentiels, journaux de sécurité et, avec consentement, analytique/marketing.',
        ],
      },
      {
        title: '3. Finalités',
        bullets: [
          'Traiter et livrer les commandes (exécution du contrat).',
          'Support client et communications liées à la commande.',
          'Respecter les obligations légales (facturation, comptabilité).',
          'Améliorer la boutique et les campagnes — uniquement avec consentement lorsque requis.',
        ],
      },
      {
        title: '4. Conservation et droits',
        paragraphs: [
          'Nous conservons les données aussi longtemps que nécessaire aux finalités ci-dessus et aux délais légaux. Vous pouvez demander accès, rectification, effacement, limitation ou opposition via store@padel1.app. Vous pouvez aussi déposer une plainte auprès de la CNPD (Portugal).',
        ],
      },
      {
        title: '5. Cookies',
        paragraphs: [
          'Voir la page « Cookies » et la bannière de préférences dans le pied de page de la boutique.',
        ],
      },
    ],
  },
  cookies: {
    slug: 'cookies',
    metaTitle: 'Cookies — Padel1 Store',
    metaDescription:
      'Informations sur les cookies et préférences de consentement chez Padel1 Store.',
    eyebrow: 'Cookies',
    title: 'Cookies',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Ce que nous utilisons',
        paragraphs: [
          'Nous utilisons des cookies et technologies similaires en trois catégories : (1) Essentiels — nécessaires à la boutique (langue, panier, sécurité), toujours actifs ; (2) Analytique — mesure agrégée, uniquement avec consentement ; (3) Marketing — campagnes, uniquement avec consentement.',
        ],
      },
      {
        title: 'Gérer les préférences',
        paragraphs: [
          'Vous pouvez accepter, refuser ou personnaliser les catégories non essentielles dans la bannière cookies, ou rouvrir les préférences via le lien « Cookies » du pied de page.',
        ],
      },
      {
        title: 'Plus d’informations',
        paragraphs: [
          'Détails de confidentialité : page « Confidentialité ». Questions : store@padel1.app.',
        ],
      },
    ],
  },
  disputes: {
    slug: 'disputes',
    metaTitle: 'Résolution des litiges — Padel1 Store',
    metaDescription:
      'Comment résoudre les litiges de consommation avec Padel1 Store (ADR / ODR).',
    eyebrow: 'Litiges',
    title: 'Résolution des litiges',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        title: 'Premier contact',
        paragraphs: [
          'En cas de problème de commande, contactez d’abord store@padel1.app ou +351 969 365 059. Nous cherchons une résolution rapide et amiable.',
        ],
      },
      {
        title: 'Résolution alternative des litiges (ADR)',
        paragraphs: [
          'Les consommateurs peuvent saisir des organismes de résolution alternative. Au Portugal, la liste ADR est sur https://www.consumidor.gov.pt. Vous pouvez aussi utiliser la plateforme européenne ODR : https://ec.europa.eu/consumers/odr.',
        ],
      },
      {
        title: 'Droit et for',
        paragraphs: [
          'Sauf disposition impérative contraire, le droit portugais s’applique. Rien ici ne limite les droits légaux impératifs du consommateur.',
        ],
      },
    ],
  },
}

const BY_LOCALE: Partial<Record<Locale, LegalBundle>> = {
  pt: PT,
  en: EN,
  es: ES,
  fr: FR,
}

export function getStoreLegalPage(
  slug: StoreLegalSlug,
  locale: Locale
): StoreLegalPage {
  const bundle = BY_LOCALE[locale] || EN
  return bundle[slug]
}

export function listStoreLegalNav(
  locale: Locale
): { slug: StoreLegalSlug; label: string; href: string }[] {
  const order: StoreLegalSlug[] = [...STORE_LEGAL_SLUGS]
  return order.map((slug) => ({
    slug,
    label: getStoreLegalPage(slug, locale).title,
    href: `/store/legal/${slug}`,
  }))
}
