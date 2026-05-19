import { motion } from 'framer-motion';
import { useEffect } from 'react';
import type { Monster } from '../types';
import { MonsterCan } from './MonsterCan';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface Props {
  monster: Monster;
  onClose: () => void;
}

interface StatRow {
  labelKey: TranslationKey;
  value: number;
  unit: string;
  max: number;
}

export function MonsterDetail({ monster, onClose }: Props) {
  const { t, tl } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const stats: StatRow[] = [
    { labelKey: 'detail.stat_caffeine', value: monster.caffeine, unit: 'mg', max: 200 },
    { labelKey: 'detail.stat_taurine', value: monster.taurine, unit: 'mg', max: 2000 },
    { labelKey: 'detail.stat_sugar', value: monster.sugar, unit: 'g', max: 60 },
    { labelKey: 'detail.stat_calories', value: monster.calories, unit: 'kcal', max: 220 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[80] bg-ink/92 flex items-center justify-center p-4 lg:p-10"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full max-w-7xl max-h-[92vh] overflow-y-auto bg-coal border border-bone/15"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: `0 0 0 1px ${monster.accentColor}33`,
        }}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 lg:px-10 py-4 bg-coal/95 border-b border-bone/10">
          <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] uppercase text-bone/50">
            <span className="text-venom">●</span>
            <span>{monster.category}</span>
            <span className="text-bone/30">/</span>
            <span>{monster.year}</span>
          </div>
          <button
            onClick={onClose}
            data-cursor="hover"
            className="group relative flex items-center gap-3 px-4 py-2 font-mono text-[10px] tracking-[0.3em] uppercase text-bone/70 hover:text-venom border border-bone/20 hover:border-venom transition-colors"
          >
            <span>{t('detail.close')}</span>
            <span className="relative w-3 h-3">
              <span className="absolute inset-0 rotate-45 origin-center after:content-[''] after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-current" />
              <span className="absolute inset-0 -rotate-45 origin-center after:content-[''] after:absolute after:inset-x-0 after:top-1/2 after:h-px after:bg-current" />
            </span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 p-6 lg:p-12">
          {/* Can */}
          <div className="lg:col-span-5 relative min-h-[420px] flex items-center justify-center">
            <div
              className="absolute inset-0 opacity-60 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${monster.secondaryColor}55, transparent 60%)`,
              }}
            />
            <div className="absolute inset-x-0 top-0 h-full grid-pattern-dense opacity-30 pointer-events-none" />

            {/* Static shadow blob — replaces the per-frame drop-shadow filter on the
                floating can so the animation stays compositor-only. */}
            <div
              aria-hidden
              className="absolute left-1/2 -translate-x-1/2 bottom-8 w-[70%] h-16 rounded-[50%] blur-2xl pointer-events-none"
              style={{ backgroundColor: monster.primaryColor, opacity: 0.55 }}
            />

            <motion.div
              initial={{ rotateY: -30, opacity: 0 }}
              animate={{ rotateY: -6, opacity: 1 }}
              transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <MonsterCan monster={monster} className="h-[380px] lg:h-[480px] w-auto" />
              </motion.div>
            </motion.div>

            {/* Floating side text */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 origin-left font-mono text-[10px] tracking-[0.5em] uppercase text-bone/40 whitespace-nowrap">
              SKU // MNSTR-{monster.id.toUpperCase()}
            </div>
          </div>

          {/* Info */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase text-venom mb-3">
                <span className="block w-6 h-px bg-venom" />
                <span>{t('detail.flavour_profile')}</span>
                <span className="text-bone/40">/ {tl(monster.flavor)}</span>
              </div>
              <h3 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.85] tracking-tight text-bone">
                {monster.name.toUpperCase()}
              </h3>
              <p
                className="mt-3 font-display text-2xl lg:text-3xl"
                style={{
                  color:
                    monster.accentColor === '#ffffff'
                      ? '#3afc6a'
                      : monster.accentColor,
                }}
              >
                {tl(monster.tagline)}
              </p>
            </motion.div>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-8 text-bone/80 text-base lg:text-lg leading-relaxed max-w-2xl"
            >
              {tl(monster.description)}
            </motion.p>

            {/* Stats */}
            <div className="mt-12 space-y-5">
              {stats.map((s, i) => (
                <Stat
                  key={s.labelKey}
                  label={t(s.labelKey)}
                  value={s.value}
                  unit={s.unit}
                  max={s.max}
                  index={i}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.5 }}
              className="mt-12 flex flex-wrap items-center gap-4 pt-6 border-t border-bone/10"
            >
              <div className="font-mono text-[10px] tracking-[0.3em] text-bone/40 uppercase">
                {t('detail.released')} <span className="text-venom">{monster.year}</span>
              </div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-bone/40 uppercase">
                {t('detail.volume')}
              </div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-bone/40 uppercase">
                {t('detail.served')}
              </div>
              <div className="ml-auto font-mono text-[10px] tracking-[0.4em] uppercase text-venom flex items-center gap-2">
                <span>{t('detail.esc_hint')}</span>
                <span className="px-1.5 py-0.5 border border-venom/50">ESC</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Stat({
  label,
  value,
  unit,
  max,
  index,
}: {
  label: string;
  value: number;
  unit: string;
  max: number;
  index: number;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.45 + index * 0.08, duration: 0.5 }}
    >
      <div className="flex items-baseline justify-between mb-2">
        <div className="font-mono text-[11px] tracking-[0.4em] uppercase text-bone/60">
          {label}
        </div>
        <div className="font-display text-2xl text-bone">
          {value.toLocaleString()}
          <span className="ml-1 text-base text-venom">{unit}</span>
        </div>
      </div>
      <div className="relative h-2 bg-bone/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ delay: 0.55 + index * 0.08, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-y-0 left-0 bg-venom"
        />
        <div className="absolute inset-y-0 right-0 w-px bg-bone/30" />
        <div className="absolute inset-y-0 left-1/4 w-px bg-bone/20" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-bone/20" />
        <div className="absolute inset-y-0 left-3/4 w-px bg-bone/20" />
      </div>
    </motion.div>
  );
}
