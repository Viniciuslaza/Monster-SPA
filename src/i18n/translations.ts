export type Lang = 'en' | 'pt';

/**
 * English copy is the source of truth — its keys define the union type used
 * everywhere else, so `pt` is required to have the exact same shape.
 */
const en = {
  // Nav
  'nav.lineup': 'Lineup',
  'nav.code': 'The Code',
  'nav.athletes': 'Athletes',
  'nav.lair': 'Lair',
  'nav.brand_sub': 'ENERGY · UNOFFICIAL',
  'nav.lang_label': 'Language',

  // Loader
  'loader.unleashing': 'Unleashing',

  // Hero
  'hero.sector': 'Sector 01 / Hero',
  'hero.location_tag': '// CORONA, CA',
  'hero.volume_kicker': 'Volume XVI · 473 ml',
  'hero.unleash': 'UNLEASH',
  'hero.the': 'THE',
  'hero.beast': 'BEAST',
  'hero.body':
    'Sixteen flavours, one feral idea. A field guide to every can in the lineup — every gradient, every claw mark, every milligram of caffeine. Built for the long burn, the late shift, and the people who refuse to coast.',
  'hero.cta_primary': 'Crack a can',
  'hero.cta_secondary': 'The code',
  'hero.scroll': 'Scroll',
  'hero.live_signal': 'Live signal · 24/7',
  'hero.caffeine_label': 'CAFFEINE',
  'hero.est_label': 'EST. 2002',
  'hero.city_label': 'CORONA, CA',

  // Manifesto
  'manifesto.index': '02',
  'manifesto.section': 'The Code',
  'manifesto.headline_1': 'EVERY CAN.',
  'manifesto.headline_2': 'EVERY FLAVOR.',
  'manifesto.headline_3': 'EVERY EDGE.',
  'manifesto.body':
    'Monster wasn’t built in a boardroom — it was bolted together in the back of a sound check, in a pit lane, in a half-pipe at midnight. This is the field guide: every can, every gradient, every milligram.',
  'manifesto.file_ref': 'File ref · MNSTR-CORE-2002 / Patch 16.0',
  'manifesto.stat1_label': 'Flavors in the lineup',
  'manifesto.stat1_sub': 'Hand-tuned, no fillers.',
  'manifesto.stat2_label': 'Caffeine per 16oz',
  'manifesto.stat2_sub': 'The legal kind of fast.',
  'manifesto.stat3_label': 'Year unleashed',
  'manifesto.stat3_sub': 'Corona, California.',
  'manifesto.stat4_label': 'Word of warning',
  'manifesto.stat4_sub': 'Drink. Don’t mix.',

  // Lineup
  'lineup.index': '03',
  'lineup.section': 'The Lineup',
  'lineup.headline_1': 'PICK YOUR',
  'lineup.headline_2': 'POISON.',
  'lineup.subtitle':
    'Every can in the family — Original, Ultra, Juice, Java. Tap one for stats, taste notes, and the year it crawled out of the lab.',
  'lineup.filter.all': 'ALL',

  // Monster detail modal
  'detail.flavour_profile': 'Flavour profile',
  'detail.stat_caffeine': 'Caffeine',
  'detail.stat_taurine': 'Taurine',
  'detail.stat_sugar': 'Sugar',
  'detail.stat_calories': 'Calories',
  'detail.released': 'Released',
  'detail.volume': '· Volume 473 ml',
  'detail.served': '· Best served cold',
  'detail.esc_hint': 'ESC to close',
  'detail.close': 'Close',

  // Marquee tape
  'marquee.unleash': 'UNLEASH THE BEAST',
  'marquee.caffeine': '160 MG',
  'marquee.est': 'EST. 2002',
  'marquee.every': 'EVERY CAN · EVERY EDGE',
  'marquee.corona': 'CORONA · CA',
  'marquee.volume': '473 ML',
  'marquee.brakes': 'NO BRAKES',

  // Footer
  'footer.col_lineup': 'Lineup',
  'footer.col_culture': 'Culture',
  'footer.col_lair': 'Lair',
  'footer.link_motorsport': 'Motorsport',
  'footer.link_music': 'Music',
  'footer.link_gaming': 'Gaming',
  'footer.link_athletes': 'Athletes',
  'footer.link_crew': 'Crew',
  'footer.link_stockists': 'Stockists',
  'footer.link_drops': 'Drops',
  'footer.link_fieldguide': 'Field guide',
  'footer.link_press': 'Press',
  'footer.hero_1': 'DRINK.',
  'footer.hero_2': 'SURVIVE.',
  'footer.hero_3': 'REPEAT.',
  'footer.disclaimer':
    'An unofficial visual tribute to the Monster Energy lineup. Not affiliated with Monster Beverage Corporation. Trademarks belong to their respective owners.',
  'footer.frequency': 'Frequency',
  'footer.newsletter_copy': 'Get pinged when a new can crawls out of the lab.',
  'footer.subscribe': 'Subscribe →',
  'footer.system': 'System nominal',
  'footer.version': 'v16.0 · Built in Corona',
} as const;

export type TranslationKey = keyof typeof en;

const pt: Record<TranslationKey, string> = {
  // Nav
  'nav.lineup': 'Linha',
  'nav.code': 'O Código',
  'nav.athletes': 'Atletas',
  'nav.lair': 'Covil',
  'nav.brand_sub': 'ENERGY · NÃO OFICIAL',
  'nav.lang_label': 'Idioma',

  // Loader
  'loader.unleashing': 'Libertando',

  // Hero
  'hero.sector': 'Setor 01 / Hero',
  'hero.location_tag': '// CORONA, CA',
  'hero.volume_kicker': 'Volume XVI · 473 ml',
  'hero.unleash': 'LIBERTE',
  'hero.the': 'A',
  'hero.beast': 'FERA',
  'hero.body':
    'Dezesseis sabores, uma ideia selvagem. Um guia de campo para cada lata da linha — cada gradiente, cada marca de garra, cada miligrama de cafeína. Feito para a queima longa, o turno tardio e quem se recusa a desacelerar.',
  'hero.cta_primary': 'Abrir uma lata',
  'hero.cta_secondary': 'O código',
  'hero.scroll': 'Role',
  'hero.live_signal': 'Sinal ao vivo · 24/7',
  'hero.caffeine_label': 'CAFEÍNA',
  'hero.est_label': 'DESDE 2002',
  'hero.city_label': 'CORONA, CA',

  // Manifesto
  'manifesto.index': '02',
  'manifesto.section': 'O Código',
  'manifesto.headline_1': 'TODA LATA.',
  'manifesto.headline_2': 'TODO SABOR.',
  'manifesto.headline_3': 'TODA VANTAGEM.',
  'manifesto.body':
    'A Monster não nasceu numa sala de reuniões — foi montada nos bastidores de uma passagem de som, num pit lane, numa half-pipe à meia-noite. Este é o guia de campo: cada lata, cada gradiente, cada miligrama.',
  'manifesto.file_ref': 'Ref. arquivo · MNSTR-CORE-2002 / Patch 16.0',
  'manifesto.stat1_label': 'Sabores na linha',
  'manifesto.stat1_sub': 'Calibrados à mão, sem enchimento.',
  'manifesto.stat2_label': 'Cafeína por 473 ml',
  'manifesto.stat2_sub': 'Veloz, mas dentro da lei.',
  'manifesto.stat3_label': 'Ano de lançamento',
  'manifesto.stat3_sub': 'Corona, Califórnia.',
  'manifesto.stat4_label': 'Aviso',
  'manifesto.stat4_sub': 'Beba. Não misture.',

  // Lineup
  'lineup.index': '03',
  'lineup.section': 'A Linha',
  'lineup.headline_1': 'ESCOLHA SEU',
  'lineup.headline_2': 'VENENO.',
  'lineup.subtitle':
    'Toda lata da família — Original, Ultra, Juice, Java. Toque em uma para ver estatísticas, notas de sabor e o ano em que ela rastejou para fora do laboratório.',
  'lineup.filter.all': 'TODAS',

  // Monster detail modal
  'detail.flavour_profile': 'Perfil de sabor',
  'detail.stat_caffeine': 'Cafeína',
  'detail.stat_taurine': 'Taurina',
  'detail.stat_sugar': 'Açúcar',
  'detail.stat_calories': 'Calorias',
  'detail.released': 'Lançada em',
  'detail.volume': '· Volume 473 ml',
  'detail.served': '· Sirva bem gelada',
  'detail.esc_hint': 'ESC para fechar',
  'detail.close': 'Fechar',

  // Marquee
  'marquee.unleash': 'LIBERTE A FERA',
  'marquee.caffeine': '160 MG',
  'marquee.est': 'DESDE 2002',
  'marquee.every': 'TODA LATA · TODA VANTAGEM',
  'marquee.corona': 'CORONA · CA',
  'marquee.volume': '473 ML',
  'marquee.brakes': 'SEM FREIOS',

  // Footer
  'footer.col_lineup': 'Linha',
  'footer.col_culture': 'Cultura',
  'footer.col_lair': 'Covil',
  'footer.link_motorsport': 'Automobilismo',
  'footer.link_music': 'Música',
  'footer.link_gaming': 'Games',
  'footer.link_athletes': 'Atletas',
  'footer.link_crew': 'Equipe',
  'footer.link_stockists': 'Pontos de venda',
  'footer.link_drops': 'Drops',
  'footer.link_fieldguide': 'Guia de campo',
  'footer.link_press': 'Imprensa',
  'footer.hero_1': 'BEBA.',
  'footer.hero_2': 'SOBREVIVA.',
  'footer.hero_3': 'REPITA.',
  'footer.disclaimer':
    'Um tributo visual não oficial à linha Monster Energy. Não é afiliada à Monster Beverage Corporation. As marcas registradas pertencem aos seus respectivos donos.',
  'footer.frequency': 'Frequência',
  'footer.newsletter_copy':
    'Receba um aviso quando uma nova lata sair do laboratório.',
  'footer.subscribe': 'Inscrever →',
  'footer.system': 'Sistema operacional',
  'footer.version': 'v16.0 · Feito em Corona',
};

export const translations: Record<Lang, Record<TranslationKey, string>> = {
  en,
  pt,
};
