import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, [role="button"], input, select, textarea, label')
      );
      setActive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (prefersReduced || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: active ? 1.55 : 1,
        opacity: active ? 0.45 : 0.22,
      }}
      transition={{ duration: 0.2 }}
      className="fixed top-0 left-0 z-[70] w-7 h-7 rounded-full border border-[#243D35] pointer-events-none hidden lg:block"
    />
  );
}
