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

const BY_LOCALE: Partial<Record<Locale, LegalBundle>> = {
  pt: PT,
  en: EN,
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
