import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Heart, MessageCircle, Users, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { ParticleField } from '../motion/ParticleField';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const nodes = [[80,145,'GGITS'],[190,70,'GGCT'],[315,105,'GGCE']] as const;

export function CampusNetworkVisual() {
  const [matched, setMatched] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!matched) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();
    const key = (event: KeyboardEvent) => { if (event.key === 'Escape') setMatched(false); if (event.key === 'Tab') { event.preventDefault(); closeRef.current?.focus(); } };
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); trigger?.focus(); };
  }, [matched]);
  return <div className="visual campus-visual cinematic-campus">
    <ParticleField />
    <motion.svg viewBox="0 0 500 290" aria-hidden="true">
      <g className="links"><motion.path d="M80 145L190 70L315 105M80 145L210 225L315 105L405 220M190 70L210 225" initial={reduced ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1.6 }} /></g>
      {nodes.map(([x,y,t], index) => <motion.g className="node" key={t} transform={`translate(${x} ${y})`} initial={reduced ? false : { scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', delay: index * .18 }}><circle r="24"/><circle r="4"/><text y="42">{t}</text></motion.g>)}
      {[0,1,2,3,4,5].map(index => <motion.circle className="student-node" key={index} cx={65 + index * 72} cy={210 - (index % 2) * 50} r="4" animate={reduced ? {} : { y: [0, -7, 0], opacity: [.4, 1, .4] }} transition={{ duration: 2.5 + index * .2, repeat: Infinity }} />)}
    </motion.svg>
    <div className="campus-feed"><motion.span initial={{ x: 20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}><MessageCircle />Real-time chat</motion.span><motion.span initial={{ x: 20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ delay: .14 }}><Users />Clubs</motion.span><motion.span initial={{ x: 20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} transition={{ delay: .28 }}><CalendarDays />Events</motion.span></div>
    <motion.div className="match-card" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.65} onDragEnd={(_, info) => { if (info.offset.x > 60) setMatched(true); }} whileDrag={{ rotate: 5, scale: 1.03 }}><div className="match-avatar"><Users /></div><b>Campus profile</b><span>Swipe right to connect</span><button ref={triggerRef} onClick={() => setMatched(true)}><Heart /> Match</button></motion.div>
    {matched && createPortal(<AnimatePresence><motion.div className="match-overlay" role="dialog" aria-modal="true" aria-labelledby="match-title" initial={reduced ? false : { opacity: 0, backdropFilter: 'blur(0px)' }} animate={{ opacity: 1, backdropFilter: 'blur(18px)' }} exit={{ opacity: 0 }}><ParticleField /><button className="match-x" onClick={() => setMatched(false)} aria-label="Close match celebration"><X /></button><motion.div className="match-rings" aria-hidden="true"><i /><i /><i /></motion.div><motion.div className="match-message" initial={reduced ? false : { scale: .55, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 170, damping: 15 }}><Heart /><p>CampusMate</p><h2 id="match-title">IT’S A<br/>MATCH!</h2><button ref={closeRef} onClick={() => setMatched(false)}>Return to Campus</button></motion.div></motion.div></AnimatePresence>, document.body)}
  </div>;
}
