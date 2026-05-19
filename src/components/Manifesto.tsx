import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';

interface StatDef {
  value: number;
  suffix: string;
  labelKey: TranslationKey;
  subKey: TranslationKey;
}

const STATS: StatDef[] = [
  { value: 16, suffix: '', labelKey: 'manifesto.stat1_label', subKey: 'manifesto.stat1_sub' },
  { value: 160, suffix: 'mg', labelKey: 'manifesto.stat2_label', subKey: 'manifesto.stat2_sub' },
  { value: 2002, suffix: '', labelKey: 'manifesto.stat3_label', subKey: 'manifesto.stat3_sub' },
  { value: 1, suffix: '', labelKey: 'manifesto.stat4_label', subKey: 'manifesto.stat4_sub' },
];

export function Manifesto() {
  const { t } = useLanguage();

  return (
    <section
      id="manifesto"
      className="relative py-32 lg:py-48 overflow-hidden bg-ink"
    >
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-32 left-1/4 w-[40rem] h-[40rem] rounded-full bg-venom/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-[110rem] mx-auto px-6 lg:px-12">
        <SectionLabel index={t('manifesto.index')} name={t('manifesto.section')} />

        <div className="mt-12 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-display text-[clamp(2.8rem,8vw,8rem)] leading-[0.88] tracking-tight"
            >
              <span className="block text-bone">{t('manifesto.headline_1')}</span>
              <span className="block text-stroke">{t('manifesto.headline_2')}</span>
              <span className="block text-venom drop-glow-venom">{t('manifesto.headline_3')}</span>
            </motion.h2>
          </div>
          <div className="lg:col-span-5 lg:pt-10 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-bone/80 text-lg leading-relaxed"
            >
              {t('manifesto.body')}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="font-mono text-xs tracking-[0.3em] text-venom uppercase border-l-2 border-venom pl-4"
            >
              {t('manifesto.file_ref')}
            </motion.div>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <StatCard key={s.labelKey} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: StatDef;
  index: number;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString());

  useEffect(() => {
    if (inView) {
      const controls = animate(count, stat.value, {
        duration: 1.6,
        delay: 0.15 * index,
        ease: [0.2, 0.8, 0.2, 1],
      });
      return controls.stop;
    }
  }, [inView, stat.value, index, count]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="group relative p-6 border border-bone/10 hover:border-venom/60 transition-colors bg-coal/40"
    >
      <div className="absolute top-2 right-2 font-mono text-[9px] tracking-[0.3em] text-bone/30 group-hover:text-venom transition-colors">
        0{index + 1}
      </div>
      <div className="flex items-baseline gap-1">
        <motion.span className="font-display text-[clamp(3rem,7vw,6rem)] leading-none text-bone group-hover:text-venom transition-colors">
          {rounded}
        </motion.span>
        <span className="font-display text-2xl text-venom">{stat.suffix}</span>
      </div>
      <div className="mt-4 font-mono text-[10px] tracking-[0.3em] uppercase text-bone/80">
        {t(stat.labelKey)}
      </div>
      <div className="mt-1 text-sm text-bone/50">{t(stat.subKey)}</div>
      <div className="absolute bottom-0 left-0 h-px w-0 bg-venom transition-all duration-700 group-hover:w-full" />
    </motion.div>
  );
}

function SectionLabel({ index, name }: { index: string; name: string }) {
  return (
    <div className="flex items-center gap-6 font-mono text-xs tracking-[0.4em] uppercase text-bone/50">
      <span className="text-venom">{index}</span>
      <div className="h-px flex-1 bg-bone/15 max-w-[200px]" />
      <span>{name}</span>
    </div>
  );
}
