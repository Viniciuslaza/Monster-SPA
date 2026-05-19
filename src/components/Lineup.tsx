import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { CATEGORIES, monsters } from '../data/monsters';
import type { Monster } from '../types';
import { MonsterCan } from './MonsterCan';
import { MonsterDetail } from './MonsterDetail';
import { useLanguage } from '../i18n/LanguageContext';

type Filter = (typeof CATEGORIES)[number];

export function Lineup() {
  const { t, tl } = useLanguage();
  const [filter, setFilter] = useState<Filter>('ALL');
  const [selected, setSelected] = useState<Monster | null>(null);

  const filtered = useMemo(
    () =>
      filter === 'ALL'
        ? monsters
        : monsters.filter((m) => m.category === filter),
    [filter],
  );

  return (
    <section id="lineup" className="relative py-32 lg:py-44 bg-ink overflow-hidden">
      <div className="absolute inset-0 grid-pattern-dense opacity-30 pointer-events-none" />

      <div className="relative max-w-[110rem] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-center gap-6 font-mono text-xs tracking-[0.4em] uppercase text-bone/50">
          <span className="text-venom">{t('lineup.index')}</span>
          <div className="h-px flex-1 bg-bone/15 max-w-[200px]" />
          <span>{t('lineup.section')}</span>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="lg:col-span-8 font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.88] tracking-tight"
          >
            <span className="block text-bone">{t('lineup.headline_1')}</span>
            <span className="block text-venom drop-glow-venom">{t('lineup.headline_2')}</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-4 text-bone/70 text-base leading-relaxed"
          >
            {t('lineup.subtitle')}
          </motion.p>
        </div>

        {/* Category pills */}
        <div className="mt-14 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = c === filter;
            const label = c === 'ALL' ? t('lineup.filter.all') : c;
            const count =
              c === 'ALL'
                ? monsters.length
                : monsters.filter((m) => m.category === c).length;
            return (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`relative px-5 py-2 font-mono text-[11px] uppercase tracking-[0.3em] border transition-colors ${
                  active
                    ? 'bg-venom text-ink border-venom'
                    : 'border-bone/20 text-bone/70 hover:border-venom hover:text-venom'
                }`}
              >
                {label}
                <span className="ml-3 text-[9px] opacity-60">
                  {count.toString().padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-bone/10"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => (
              <CanCard
                key={m.id}
                monster={m}
                index={i}
                flavorLabel={tl(m.flavor)}
                onSelect={() => setSelected(m)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <MonsterDetail monster={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function CanCard({
  monster,
  index,
  flavorLabel,
  onSelect,
}: {
  monster: Monster;
  index: number;
  flavorLabel: string;
  onSelect: () => void;
}) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      onClick={onSelect}
      data-cursor="hover"
      className="group relative bg-coal text-left overflow-hidden aspect-[3/4] flex flex-col"
    >
      {/* Glow blob behind can */}
      <div
        className="absolute -inset-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
        style={{ background: monster.secondaryColor }}
      />

      {/* Card overlay grid */}
      <div className="absolute inset-0 grid-pattern-dense opacity-30 group-hover:opacity-50 transition-opacity" />

      {/* Index + category */}
      <div className="relative z-10 flex items-start justify-between p-4 font-mono text-[10px] tracking-[0.3em] text-bone/40 group-hover:text-venom transition-colors">
        <span>#{(index + 1).toString().padStart(2, '0')}</span>
        <span>{monster.category}</span>
      </div>

      {/* Can */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 -mt-2">
        <motion.div
          whileHover={{ y: -16, rotate: -3, scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          className="drop-shadow-2xl"
        >
          <MonsterCan
            monster={monster}
            className="h-[260px] sm:h-[280px] w-auto"
          />
        </motion.div>
      </div>

      {/* Title */}
      <div className="relative z-10 p-4 border-t border-bone/10 group-hover:border-venom/40 transition-colors">
        <div className="font-display text-xl tracking-tight text-bone leading-none">
          {monster.name.toUpperCase()}
        </div>
        <div className="mt-1 font-mono text-[10px] tracking-[0.3em] text-bone/50 group-hover:text-venom transition-colors">
          {flavorLabel.toUpperCase()} · {monster.year}
        </div>
      </div>

      {/* Hover corner brackets */}
      <span className="pointer-events-none absolute top-0 left-0 w-4 h-4 border-t border-l border-venom opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="pointer-events-none absolute top-0 right-0 w-4 h-4 border-t border-r border-venom opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="pointer-events-none absolute bottom-0 left-0 w-4 h-4 border-b border-l border-venom opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-4 h-4 border-b border-r border-venom opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.button>
  );
}
