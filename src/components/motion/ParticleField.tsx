import { motion } from 'framer-motion';
import { usePerformanceTier } from '../../hooks/usePerformanceTier';

const points = Array.from({ length: 28 }, (_, index) => ({ x: (index * 37) % 97, y: (index * 61) % 93, size: 1 + (index % 3), delay: (index % 8) * .24 }));
export function ParticleField({ className = '' }: { className?: string }) {
  const tier = usePerformanceTier();
  const count = tier === 'full' ? 28 : tier === 'compact' ? 12 : 0;
  return <div className={`particle-field ${className}`} aria-hidden="true">{points.slice(0, count).map((point, index) => <motion.i key={index} style={{ left: `${point.x}%`, top: `${point.y}%`, width: point.size, height: point.size }} animate={{ opacity: [.16, .8, .16], y: [0, -8, 0] }} transition={{ duration: 3.8 + index % 4, delay: point.delay, repeat: Infinity, ease: 'easeInOut' }} />)}</div>;
}
