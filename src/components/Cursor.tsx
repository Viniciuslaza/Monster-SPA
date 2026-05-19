import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Custom cursor: two springs (tight dot + slower outline) tracking the pointer.
 *
 * The two spring tiers are evaluated on the main thread, so anything else
 * that pegs the main thread (heavy paints, large backdrop-filters, etc.)
 * will visibly delay the cursor. To stay smooth we keep the cursor elements
 * fixed-size and only animate `scale` for hover — that keeps the work on
 * the compositor and never triggers layout.
 */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 35, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 600, damping: 35, mass: 0.4 });
  const tx = useSpring(x, { stiffness: 120, damping: 18, mass: 0.6 });
  const ty = useSpring(y, { stiffness: 120, damping: 18, mass: 0.6 });

  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: Event) => {
      const target = e.target as HTMLElement | null;
      setActive(
        !!target?.closest?.('a, button, [role="button"], [data-cursor="hover"]'),
      );
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:block will-change-transform"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          className="w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-venom will-change-transform"
          animate={{
            scale: active ? 2.25 : 1,
            opacity: active ? 0.85 : 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[89] hidden md:block will-change-transform"
        style={{ x: tx, y: ty }}
      >
        <motion.div
          className="w-9 h-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-venom will-change-transform"
          animate={{
            scale: active ? 1.55 : 1,
            opacity: active ? 0.9 : 0.45,
            rotate: active ? 45 : 0,
          }}
          transition={{ type: 'spring', stiffness: 200, damping: 22 }}
        />
      </motion.div>
    </>
  );
}
