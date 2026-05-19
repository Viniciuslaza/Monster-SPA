import { motion, useScroll, useTransform } from 'framer-motion';
import { ClawLogo } from './ClawLogo';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

const links: { key: TranslationKey; href: string }[] = [
  { key: 'nav.lineup', href: '#lineup' },
  { key: 'nav.code', href: '#manifesto' },
  { key: 'nav.athletes', href: '#athletes' },
  { key: 'nav.lair', href: '#lair' },
];

export function Nav() {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const padY = useTransform(scrollY, [0, 200], [22, 12]);
  const bg = useTransform(
    scrollY,
    [0, 200],
    ['rgba(5,5,5,0)', 'rgba(5,5,5,0.85)'],
  );
  const blur = useTransform(scrollY, [0, 200], ['blur(0px)', 'blur(12px)']);
  const borderOpacity = useTransform(scrollY, [0, 200], [0, 1]);

  return (
    <motion.header
      className="fixed top-0 inset-x-0 z-50"
      style={{
        paddingTop: padY,
        paddingBottom: padY,
        backgroundColor: bg,
        backdropFilter: blur,
      }}
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute bottom-0 inset-x-0 h-px bg-venom/30"
      />
      <div className="mx-auto max-w-[110rem] px-6 lg:px-12 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 group">
          <ClawLogo className="w-7 h-8 transition-transform duration-500 group-hover:rotate-[8deg]" />
          <div className="leading-none">
            <div className="font-display text-2xl tracking-tight text-bone">
              MONSTER
            </div>
            <div className="font-mono text-[10px] tracking-[0.45em] text-venom -mt-0.5">
              {t('nav.brand_sub')}
            </div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 rounded-full border border-bone/10 px-2 py-1 backdrop-blur">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-bone/80 hover:text-venom transition-colors"
            >
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
        </div>
      </div>
    </motion.header>
  );
}
