import { ClawLogo } from './ClawLogo';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface Column {
  titleKey: TranslationKey;
  linkKeys: TranslationKey[];
}

const COLUMNS: Column[] = [
  {
    titleKey: 'footer.col_lineup',
    linkKeys: [],
  },
  {
    titleKey: 'footer.col_culture',
    linkKeys: [
      'footer.link_motorsport',
      'footer.link_music',
      'footer.link_gaming',
      'footer.link_athletes',
      'footer.link_crew',
    ],
  },
  {
    titleKey: 'footer.col_lair',
    linkKeys: [
      'footer.link_stockists',
      'footer.link_drops',
      'footer.link_fieldguide',
      'footer.link_press',
    ],
  },
];

// First column links use the Monster sub-brand names directly (kept as brand text, not localized).
const LINEUP_LINKS = ['Original', 'Ultra', 'Juice', 'Java', 'Reserve'];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      id="lair"
      className="relative bg-coal text-bone overflow-hidden border-t border-venom/40"
    >
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[40rem] h-[40rem] rounded-full bg-venom/10 blur-3xl" />

      <div className="relative max-w-[110rem] mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Big mark */}
          <div className="lg:col-span-5">
            <ClawLogo className="w-24 h-28 drop-glow-venom" />
            <div className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] tracking-tight">
              <span className="block text-bone">{t('footer.hero_1')}</span>
              <span className="block text-stroke">{t('footer.hero_2')}</span>
              <span className="block text-venom drop-glow-venom">
                {t('footer.hero_3')}
              </span>
            </div>
            <p className="mt-6 max-w-md text-bone/60 text-sm leading-relaxed">
              {t('footer.disclaimer')}
            </p>
          </div>

          {/* Columns */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-8">
            {COLUMNS.map((col, idx) => {
              const linkLabels =
                idx === 0 ? LINEUP_LINKS : col.linkKeys.map((k) => t(k));
              return (
                <div key={col.titleKey}>
                  <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-venom mb-5">
                    {t(col.titleKey)}
                  </div>
                  <ul className="space-y-2">
                    {linkLabels.map((l) => (
                      <li key={l}>
                        <a
                          href="#"
                          className="font-display text-2xl tracking-tight text-bone/90 hover:text-venom transition-colors"
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-venom">
              {t('footer.frequency')}
            </div>
            <p className="text-sm text-bone/60 leading-relaxed">
              {t('footer.newsletter_copy')}
            </p>
            <form
              className="flex flex-col gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="you@beast.io"
                className="bg-transparent border border-bone/20 focus:border-venom outline-none px-3 py-2.5 font-mono text-xs tracking-widest text-bone placeholder:text-bone/30"
              />
              <button
                type="submit"
                className="group relative bg-venom px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.3em] text-ink hover:bg-toxic transition-colors"
              >
                <span className="relative z-10">{t('footer.subscribe')}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Bottom rail */}
        <div className="mt-20 pt-6 border-t border-bone/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-bone/40">
          <div className="flex items-center gap-2">
            <span className="block w-2 h-2 bg-venom animate-flicker" />
            <span>
              {t('footer.system')} · {new Date().getFullYear()}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#" className="hover:text-venom transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-venom transition-colors">
              YouTube
            </a>
            <a href="#" className="hover:text-venom transition-colors">
              TikTok
            </a>
            <a href="#" className="hover:text-venom transition-colors">
              Discord
            </a>
          </div>
          <div className="text-bone/30">{t('footer.version')}</div>
        </div>
      </div>

      {/* Bottom giant text */}
      <div className="relative overflow-hidden border-t border-bone/10">
        <div className="font-display whitespace-nowrap text-[clamp(6rem,22vw,22rem)] leading-[0.85] tracking-tighter text-stroke select-none -mb-[0.18em] px-4">
          MONSTER · ENERGY
        </div>
      </div>
    </footer>
  );
}
