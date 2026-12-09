import type { Locale } from '@/i18n/config'

export type OrganizerPlanId = 'lite' | 'bar' | 'full'

export type OrganizerPlanCopy = {
  id: OrganizerPlanId
  name: string
  pack: string
  price: string
  period: string
  lead: string
  features: string[]
  highlight?: boolean
  addon?: boolean
}

export type OrganizersLandingCopy = {
  metaTitle: string
  metaDescription: string
  heroEyebrow: string
  heroTitle: string
  heroLead: string
  ctaWhatsApp: string
  ctaEmail: string
  mockupAlt: string
  valueEyebrow: string
  valueTitle: string
  valueLead: string
  values: { title: string; text: string }[]
  plansEyebrow: string
  plansTitle: string
  plansLead: string
  plans: OrganizerPlanCopy[]
  plansNote: string
  ctaTitle: string
  ctaLead: string
}

const pt: OrganizersLandingCopy = {
  metaTitle: 'Organizadores — Padel1 Tour & Manager Lite | Padel1 Store',
  metaDescription:
    'Torneios profissionais com Tour + Manager Lite. Pack Torneios (Lite), add-on Bar e Manager Full. Fala connosco: WhatsApp ou info@padel1.app.',
  heroEyebrow: 'Para organizadores',
  heroTitle: 'Torneios sem caos. Controlo total no dia.',
  heroLead:
    'Inscrições online, grupos, live e finalização no Tour — com CRM Lite para jogadores, venues e métricas. Sem precisares de um clube físico.',
  ctaWhatsApp: 'Falar no WhatsApp',
  ctaEmail: 'Escrever para info@padel1.app',
  mockupAlt:
    'Mockup desktop do PADEL ONE Tour — gestão de equipas, fases e live de um torneio',
  valueEyebrow: 'Porquê Padel1',
  valueTitle: 'Feito para quem organiza a sério',
  valueLead:
    'Do link de inscrição ao PDF final — o mesmo ecossistema que os jogadores já usam em padel1.app.',
  values: [
    {
      title: 'Tour = só torneios',
      text: 'Criar, editar, inscrever, sortear grupos, jogos, live e finalizar. O ciclo completo do evento num ecrã limpo.',
    },
    {
      title: 'Manager Lite incluído',
      text: 'Comprar Torneios activa Manager Lite: roster, níveis, venues, sponsors e métricas — igual para organizador independente ou clube.',
    },
    {
      title: 'Jogadores já na app',
      text: 'Inscrições, níveis e resultados fluem para a app do jogador. Menos WhatsApp manual, mais presença no dia.',
    },
  ],
  plansEyebrow: 'Planos',
  plansTitle: 'Torneios, Bar e Full',
  plansLead:
    'Tournaments activa sempre Manager Lite. Bar é add-on. Full é o pack Manager completo.',
  plans: [
    {
      id: 'lite',
      name: 'Manager Lite',
      pack: 'Pack Torneios',
      price: '39,90€',
      period: '/mês',
      lead: 'Tournaments → Lite. Ideal para organizadores independentes e clubes sem pack full.',
      features: [
        'Tour: ciclo completo do torneio',
        'Manager Lite: jogadores, venues, métricas',
        'Inscrições online + pagamentos',
        'Live, cartaz e pack Instagram',
      ],
      highlight: true,
    },
    {
      id: 'bar',
      name: 'Bar',
      pack: 'Add-on',
      price: '39,90€',
      period: '/mês',
      lead: 'Add-on sobre Lite — pedidos e operação de bar no dia do evento.',
      features: [
        'Activa o módulo Bar no Manager',
        'Combina com Torneios (Lite + Bar)',
        'Operação no clube ou no evento',
      ],
      addon: true,
    },
    {
      id: 'full',
      name: 'Manager Full',
      pack: 'Pack Manager',
      price: '69,90€',
      period: '/mês',
      lead: 'Shell completo do clube: bookings, academia e tudo o que o Lite não inclui.',
      features: [
        'Tudo do Lite + shell full',
        'Bookings e academia',
        'Staff, open games e mais',
      ],
    },
  ],
  plansNote:
    'Preços mensais indicativos. Activação e faturação via equipa Padel1 — sem checkout self-serve nesta página.',
  ctaTitle: 'Pronto a organizar com Padel1?',
  ctaLead:
    'Diz-nos o teu volume de torneios e se precisas de Bar. Respondemos por WhatsApp ou email.',
}

const en: OrganizersLandingCopy = {
  metaTitle: 'Organizers — Padel1 Tour & Manager Lite | Padel1 Store',
  metaDescription:
    'Run pro padel tournaments with Tour + Manager Lite. Tournaments pack (Lite), Bar add-on and Manager Full. Contact us on WhatsApp or info@padel1.app.',
  heroEyebrow: 'For organizers',
  heroTitle: 'Tournaments without the chaos. Full control on match day.',
  heroLead:
    'Online entries, groups, live and wrap-up in Tour — plus Lite CRM for players, venues and metrics. No physical club required.',
  ctaWhatsApp: 'Chat on WhatsApp',
  ctaEmail: 'Email info@padel1.app',
  mockupAlt:
    'Desktop mockup of PADEL ONE Tour — teams, phases and live tournament ops',
  valueEyebrow: 'Why Padel1',
  valueTitle: 'Built for serious organizers',
  valueLead:
    'From entry link to final PDF — the same ecosystem players already use on padel1.app.',
  values: [
    {
      title: 'Tour = tournaments only',
      text: 'Create, edit, register, draw groups, matches, live and finalize. The full event cycle on one clean screen.',
    },
    {
      title: 'Manager Lite included',
      text: 'Buying Tournaments unlocks Manager Lite: roster, levels, venues, sponsors and metrics — same for independents and clubs.',
    },
    {
      title: 'Players already in the app',
      text: 'Entries, levels and results flow into the player app. Less manual WhatsApp, more presence on the day.',
    },
  ],
  plansEyebrow: 'Plans',
  plansTitle: 'Tournaments, Bar and Full',
  plansLead:
    'Tournaments always activates Manager Lite. Bar is an add-on. Full is the complete Manager pack.',
  plans: [
    {
      id: 'lite',
      name: 'Manager Lite',
      pack: 'Tournaments pack',
      price: '€39.90',
      period: '/mo',
      lead: 'Tournaments → Lite. For independent organizers and clubs without the full pack.',
      features: [
        'Tour: full tournament lifecycle',
        'Manager Lite: players, venues, metrics',
        'Online entries + payments',
        'Live, poster and IG pack',
      ],
      highlight: true,
    },
    {
      id: 'bar',
      name: 'Bar',
      pack: 'Add-on',
      price: '€39.90',
      period: '/mo',
      lead: 'Add-on on top of Lite — bar orders and ops on event day.',
      features: [
        'Enables Bar in Manager',
        'Pairs with Tournaments (Lite + Bar)',
        'Club or event-day ops',
      ],
      addon: true,
    },
    {
      id: 'full',
      name: 'Manager Full',
      pack: 'Manager pack',
      price: '€69.90',
      period: '/mo',
      lead: 'Full club shell: bookings, academy and everything Lite does not include.',
      features: [
        'Everything in Lite + full shell',
        'Bookings and academy',
        'Staff, open games and more',
      ],
    },
  ],
  plansNote:
    'Indicative monthly prices. Activation and billing via the Padel1 team — no self-serve checkout on this page.',
  ctaTitle: 'Ready to organize with Padel1?',
  ctaLead:
    'Tell us your tournament volume and whether you need Bar. We reply on WhatsApp or email.',
}

const es: OrganizersLandingCopy = {
  ...en,
  metaTitle: 'Organizadores — Padel1 Tour & Manager Lite | Padel1 Store',
  metaDescription:
    'Torneos profesionales con Tour + Manager Lite. Pack Torneos (Lite), add-on Bar y Manager Full. WhatsApp o info@padel1.app.',
  heroEyebrow: 'Para organizadores',
  heroTitle: 'Torneos sin caos. Control total el día del evento.',
  heroLead:
    'Inscripciones online, grupos, live y cierre en Tour — con CRM Lite para jugadores, venues y métricas. Sin necesitar un club físico.',
  ctaWhatsApp: 'Hablar por WhatsApp',
  ctaEmail: 'Escribir a info@padel1.app',
  valueEyebrow: 'Por qué Padel1',
  valueTitle: 'Hecho para quien organiza en serio',
  plansEyebrow: 'Planes',
  plansTitle: 'Torneos, Bar y Full',
  plansLead:
    'Torneos activa siempre Manager Lite. Bar es add-on. Full es el pack Manager completo.',
  ctaTitle: '¿Listo para organizar con Padel1?',
  ctaLead:
    'Cuéntanos tu volumen de torneos y si necesitas Bar. Respondemos por WhatsApp o email.',
}

const fr: OrganizersLandingCopy = {
  ...en,
  metaTitle: 'Organisateurs — Padel1 Tour & Manager Lite | Padel1 Store',
  metaDescription:
    'Tournois pro avec Tour + Manager Lite. Pack Tournois (Lite), add-on Bar et Manager Full. WhatsApp ou info@padel1.app.',
  heroEyebrow: 'Pour organisateurs',
  heroTitle: 'Des tournois sans chaos. Le contrôle le jour J.',
  heroLead:
    'Inscriptions en ligne, groupes, live et clôture dans Tour — plus CRM Lite pour joueurs, lieux et métriques. Pas besoin de club physique.',
  ctaWhatsApp: 'Parler sur WhatsApp',
  ctaEmail: 'Écrire à info@padel1.app',
  valueEyebrow: 'Pourquoi Padel1',
  valueTitle: 'Conçu pour les organisateurs sérieux',
  plansEyebrow: 'Offres',
  plansTitle: 'Tournois, Bar et Full',
  plansLead:
    'Tournois active toujours Manager Lite. Bar est un add-on. Full est le pack Manager complet.',
  ctaTitle: 'Prêt à organiser avec Padel1 ?',
  ctaLead:
    'Indiquez votre volume de tournois et si vous avez besoin du Bar. Réponse WhatsApp ou email.',
}

const de: OrganizersLandingCopy = {
  ...en,
  metaTitle: 'Organisatoren — Padel1 Tour & Manager Lite | Padel1 Store',
  metaDescription:
    'Profi-Turniere mit Tour + Manager Lite. Turnier-Pack (Lite), Bar-Add-on und Manager Full. WhatsApp oder info@padel1.app.',
  heroEyebrow: 'Für Organisatoren',
  heroTitle: 'Turniere ohne Chaos. Volle Kontrolle am Spieltag.',
  heroLead:
    'Online-Anmeldungen, Gruppen, Live und Abschluss in Tour — plus Lite-CRM für Spieler, Venues und Metriken. Kein physischer Club nötig.',
  ctaWhatsApp: 'Per WhatsApp sprechen',
  ctaEmail: 'An info@padel1.app schreiben',
  valueEyebrow: 'Warum Padel1',
  valueTitle: 'Für ernsthafte Organisatoren gebaut',
  plansEyebrow: 'Pläne',
  plansTitle: 'Turniere, Bar und Full',
  plansLead:
    'Turniere aktiviert immer Manager Lite. Bar ist Add-on. Full ist das komplette Manager-Pack.',
  ctaTitle: 'Bereit, mit Padel1 zu organisieren?',
  ctaLead:
    'Sag uns dein Turnier-Volumen und ob du Bar brauchst. Antwort per WhatsApp oder E-Mail.',
}

const BY_LOCALE: Record<Locale, OrganizersLandingCopy> = {
  pt,
  en,
  es,
  fr,
  de,
}

export function getOrganizersLandingCopy(
  locale: Locale
): OrganizersLandingCopy {
  return BY_LOCALE[locale] || en
}
