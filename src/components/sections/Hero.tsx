import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { usePointerGlow } from '../../hooks/usePointerGlow';
import { ParticleField } from '../motion/ParticleField';
import { SplitText } from '../motion/SplitText';

export function Hero() {
  const reduced = useReducedMotion();
  const heroRef = usePointerGlow<HTMLElement>();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 120]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 210]);
  const gridY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 80]);
  return <section id="top" className="hero cinematic-hero" ref={heroRef}>
    <div className="hero-aurora" aria-hidden="true" /><motion.div className="hero-grid" style={{ y: gridY }} aria-hidden="true" /><ParticleField className="hero-particles" />
    <motion.div className="hero-copy" style={{ y: copyY }}>
      <motion.p className="availability" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .12 }}><i /> Open to meaningful opportunities</motion.p>
      <h1><SplitText text="Manish" delay={.08} /><br /><SplitText text="Kumar." className="outlined" delay={.2} /></h1>
      <div className="hero-bottom"><div><p className="role"><SplitText text={profile.role} mode="chars" delay={.62} /></p><motion.p className="hero-intro" initial={reduced ? false : { opacity: 0, filter: 'blur(8px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ delay: .82, duration: .8 }}>{profile.intro}</motion.p></div><a className="primary-button" href="#work">Explore my work <ArrowDown size={18} /></a></div>
    </motion.div>
    <motion.div className="portrait-wrap cinematic-portrait" style={{ y: portraitY }} initial={reduced ? false : { opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: .18 }}>
      <div className="portrait-orbit orbit-a"><i /><b /></div><div className="portrait-orbit orbit-b"><i /></div><div className="portrait-halo" />
      <img src={profile.photo} alt="Manish Kumar" /><span className="portrait-tag">Based in India <ArrowUpRight size={14} /></span>
    </motion.div>
    <div className="journey-line"><span>Energy</span><i /><span>Space</span><i /><span>Campus</span></div>
  </section>;
}
