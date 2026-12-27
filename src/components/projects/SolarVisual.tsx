import { motion } from 'framer-motion';
import { Leaf, SunMedium, Wind } from 'lucide-react';
import { ParticleField } from '../motion/ParticleField';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function SolarVisual() {
  const reduced = useReducedMotion();
  const draw = reduced ? { pathLength: 1, opacity: 1 } : { pathLength: [0, 1], opacity: [0, 1] };
  return <div className="visual solar-visual cinematic-solar">
    <ParticleField />
    <motion.div className="solar-flare" aria-hidden="true" animate={reduced ? {} : { scale: [1, 1.08, 1], opacity: [.75, 1, .75] }} transition={{ duration: 5, repeat: Infinity }} />
    <div className="sun"><div className="sun-core" /></div>
    <motion.svg className="solar-orbits" viewBox="0 0 500 440" aria-hidden="true"><motion.ellipse cx="250" cy="220" rx="180" ry="82" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.7 }} /><motion.path d="M42 350C145 285 190 320 248 215S360 105 468 70" initial={reduced ? false : { pathLength: 0 }} whileInView={draw} transition={{ duration: 2, delay: .35 }} /></motion.svg>
    <div className="solar-panel"><div className="panel-cells" /><motion.i animate={reduced ? {} : { x: ['-120%', '280%'] }} transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2 }} /></div>
    <div className="energy-beams" aria-hidden="true"><i /><i /><i /></div>
    <div className="impact-gauges" aria-label="Solar For All analysis capabilities">
      <motion.span initial={reduced ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }}><Wind /><b>CO₂</b><small>Analysis</small></motion.span>
      <motion.span initial={reduced ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: .14 }}><Leaf /><b>Trees</b><small>Impact</small></motion.span>
      <motion.span initial={reduced ? false : { opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: .28 }}><SunMedium /><b>Energy</b><small>Potential</small></motion.span>
    </div>
  </div>;
}
