import { motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

const OPTIONS: Lang[] = ['en', 'pt'];

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('nav.lang_label')}
      className="relative flex items-stretch border border-bone/20 hover:border-venom transition-colors"
    >
      {OPTIONS.map((opt) => {
        const active = lang === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => setLang(opt)}
            data-cursor="hover"
            aria-pressed={active}
            className={`relative px-3.5 py-2.5 min-w-[3rem] font-mono text-[11px] uppercase tracking-[0.3em] transition-colors ${
              active ? 'text-ink' : 'text-bone/60 hover:text-bone'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 bg-venom"
                transition={{ type: 'spring', stiffness: 500, damping: 36 }}
              />
            )}
            <span className="relative z-10">{opt}</span>
            {/* Tiny region code tucked underneath the active state */}
            {active && (
              <motion.span
                initial={{ opacity: 0, y: -2 }}
                animate={{ opacity: 0.55, y: 0 }}
                transition={{ delay: 0.15 }}
                className="pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 font-mono text-[7px] tracking-[0.3em] text-venom"
              >
                {opt === 'en' ? 'US' : 'BR'}
              </motion.span>
            )}
          </button>
        );
      })}
    </div>
  );
}
