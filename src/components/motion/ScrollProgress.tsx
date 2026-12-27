import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: .25 });
  const background = useTransform(scrollYProgress, [0, .36, .62, .82, 1], ['#d9ff73', '#ffd45f', '#62a9ff', '#a97cff', '#c58cff']);
  return <div className="scroll-rail" aria-hidden="true"><motion.i style={{ scaleY, background }} /></div>;
}
