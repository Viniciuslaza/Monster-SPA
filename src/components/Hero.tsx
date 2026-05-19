import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef } from 'react';
import { MonsterCan } from './MonsterCan';
import { monsters } from '../data/monsters';
import { useLanguage } from '../i18n/LanguageContext';

const HERO_CAN = monsters[0]; // Original

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // Parallax for layers
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yFg = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Mouse-driven glow
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const glowX = useTransform(sx, (v) => `${v * 100}%`);
  const glowY = useTransform(sy, (v) => `${v * 100}%`);
  const glowGradient = useMotionTemplate`radial-gradient(circle 700px at ${glowX} ${glowY}, rgba(58,252,106,0.28), transparent 65%)`;
  const glowOffsetX = useTransform(sx, (v) => `${(v - 0.5) * 60}px`);
  const glowOffsetY = useTransform(sy, (v) => `${(v - 0.5) * 60}px`);

  useEffect(() => {
    const handler = (e: PointerEvent) => {
      // The detail modal locks body scroll while open. Skip the gradient
      // update in that case — the Hero is offscreen and repainting a
      // full-viewport radial gradient on every pointermove costs frames
      // that the cursor springs need.
      if (document.body.style.overflow === 'hidden') return;
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener('pointermove', handler);
    return () => window.removeEventListener('pointermove', handler);
  }, [mx, my]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[120vh] overflow-hidden grain"
    >
      {/* Background layers */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 grid-pattern opacity-70 pointer-events-none"
      />
      <motion.div
        style={{
          backgroundImage: glowGradient,
          x: glowOffsetX,
          y: glowOffsetY,
        }}
        className="absolute inset-0 pointer-events-none"
      />
      <div className="absolute inset-0 scanlines pointer-events-none opacity-50" />

      {/* Top label rail */}
      <div className="absolute top-28 inset-x-0 flex items-center justify-between px-6 lg:px-12 font-mono text-[10px] tracking-[0.4em] text-bone/40 uppercase z-10">
        <div className="flex items-center gap-3">
          <span className="block w-2 h-2 bg-venom animate-flicker" />
          <span>{t('hero.sector')}</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <span>LAT 33.74° N</span>
          <span>LON 117.86° W</span>
          <span className="text-venom">{t('hero.location_tag')}</span>
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 min-h-[100vh] flex items-end px-6 lg:px-12 pb-24 pt-40">
        <div className="grid lg:grid-cols-12 gap-8 w-full max-w-[110rem] mx-auto items-end">
          {/* Left: massive headline */}
          <motion.div
            style={{ y: yFg, opacity }}
            className="lg:col-span-8 relative"
          >
            <div className="flex items-center gap-3 mb-6 font-mono text-[11px] tracking-[0.4em] text-venom uppercase">
              <div className="h-px w-12 bg-venom" />
              <span>{t('hero.volume_kicker')}</span>
            </div>

            <h1 className="font-display leading-[0.82] tracking-tight">
              <motion.span
                key={`unleash-${t('hero.unleash')}`}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                className="block text-[clamp(4.5rem,15vw,16rem)] text-bone"
              >
                {t('hero.unleash')}
              </motion.span>
              <motion.span
                key={`beast-${t('hero.beast')}`}
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
                className="block text-[clamp(4.5rem,15vw,16rem)] -mt-[0.18em]"
              >
                <span className="text-stroke-thick mr-4">{t('hero.the')}</span>
                <span className="text-venom drop-glow-venom animate-glitch inline-block">
                  {t('hero.beast')}
                </span>
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-10 max-w-xl"
            >
              <p className="font-sans text-bone/70 text-base md:text-lg leading-relaxed">
                {t('hero.body')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.6 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#lineup"
                className="group relative inline-flex items-center gap-3 bg-venom px-6 py-3.5 font-mono text-xs uppercase tracking-[0.32em] text-ink overflow-hidden"
              >
                <span className="relative z-10">{t('hero.cta_primary')}</span>
                <span className="relative z-10">→</span>
                <span className="absolute inset-0 translate-y-full bg-toxic group-hover:translate-y-0 transition-transform duration-300" />
                <span className="absolute inset-0 -translate-x-1 -translate-y-1 border border-venom group-hover:-translate-x-0 group-hover:-translate-y-0 transition-transform" />
              </a>
              <a
                href="#manifesto"
                className="inline-flex items-center gap-3 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.32em] text-bone/70 hover:text-venom transition-colors border border-bone/20 hover:border-venom"
              >
                {t('hero.cta_secondary')}
              </a>
            </motion.div>
          </motion.div>

          {/* Right: floating can */}
          <motion.div
            style={{ y: yMid, opacity }}
            className="lg:col-span-4 relative flex items-end justify-center lg:justify-end pointer-events-none"
          >
            <div className="relative">
              <div className="absolute -inset-20 rounded-full bg-venom/20 blur-3xl animate-glow-pulse" />
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: -6 }}
                transition={{ delay: 0.5, duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="relative animate-float drop-glow-venom"
              >
                <MonsterCan
                  monster={HERO_CAN}
                  className="w-[180px] md:w-[260px] lg:w-[300px] h-auto"
                />
              </motion.div>
              {/* Floating tickers around the can */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="absolute -left-24 top-1/3 hidden lg:flex flex-col gap-1 font-mono text-[10px] text-venom tracking-[0.3em]"
              >
                <span>160 MG</span>
                <span className="text-bone/50">{t('hero.caffeine_label')}</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.8 }}
                className="absolute -right-4 bottom-1/4 hidden lg:flex flex-col gap-1 font-mono text-[10px] text-bone/70 tracking-[0.3em] text-right"
              >
                <span className="text-venom">{t('hero.est_label')}</span>
                <span>{t('hero.city_label')}</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom edge: scroll cue + corner marks */}
      <div className="absolute bottom-6 inset-x-0 flex justify-between items-end px-6 lg:px-12 z-10">
        <div className="font-mono text-[10px] tracking-[0.4em] text-bone/40 uppercase flex items-center gap-3">
          <span>{t('hero.scroll')}</span>
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="block w-px h-10 bg-venom origin-top"
          />
        </div>
        <div className="font-mono text-[10px] tracking-[0.4em] text-bone/40 uppercase">
          <span className="text-venom mr-2">●</span>
          {t('hero.live_signal')}
        </div>
      </div>

      {/* Corner brackets */}
      <Corner className="top-24 left-4" />
      <Corner className="top-24 right-4" flipX />
      <Corner className="bottom-4 left-4" flipY />
      <Corner className="bottom-4 right-4" flipX flipY />
    </section>
  );
}

function Corner({
  className = '',
  flipX,
  flipY,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  return (
    <div
      className={`absolute w-6 h-6 ${className}`}
      style={{
        transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
      }}
    >
      <span className="block absolute top-0 left-0 w-full h-px bg-venom" />
      <span className="block absolute top-0 left-0 w-px h-full bg-venom" />
    </div>
  );
}
