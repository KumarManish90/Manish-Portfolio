import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function SplitText({ text, className = '', delay = 0, mode = 'words' }: { text: string; className?: string; delay?: number; mode?: 'words' | 'chars' }) {
  const reduced = useReducedMotion();
  const parts = mode === 'chars' ? [...text] : text.split(' ');
  return <span className={`split-text ${className}`} aria-label={text}>{parts.map((part, index) => <span className="split-mask" aria-hidden="true" key={`${part}-${index}`}><motion.span initial={reduced ? false : { y: '112%', rotate: 3 }} animate={{ y: 0, rotate: 0 }} transition={{ duration: .8, delay: delay + index * (mode === 'chars' ? .025 : .09), ease: [.16, 1, .3, 1] }}>{part === ' ' ? '\u00a0' : part}{mode === 'words' && index < parts.length - 1 ? '\u00a0' : ''}</motion.span></span>)}</span>;
}
