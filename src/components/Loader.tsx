import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export function Loader() {
  const { t } = useLanguage();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(timeout);
  }, []);

  if (done) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 2.2, times: [0, 0.85, 1] }}
      onAnimationComplete={() => setDone(true)}
    >
      <div className="absolute inset-0 grid-pattern-dense opacity-40" />
      <div className="absolute inset-0 radial-venom opacity-60" />

      <div className="relative flex flex-col items-center gap-8">
        <svg
          viewBox="0 0 240 280"
          className="claw-draw w-40 h-44 drop-glow-venom"
          fill="none"
        >
          <path
            d="M50 24 C42 96 56 168 70 252"
            stroke="#3afc6a"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M120 14 C112 96 128 176 122 262"
            stroke="#3afc6a"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M190 24 C198 96 184 168 170 252"
            stroke="#3afc6a"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </svg>

        <div className="flex items-center gap-3 font-mono text-xs tracking-[0.5em] text-venom uppercase">
          <span className="block w-2 h-2 bg-venom animate-flicker" />
          <span>{t('loader.unleashing')}</span>
        </div>
      </div>
    </motion.div>
  );
}
