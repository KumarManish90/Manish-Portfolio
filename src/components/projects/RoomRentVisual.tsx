import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, KeyRound, ListFilter, MapPin, Search, CalendarCheck } from 'lucide-react';
import { usePointerGlow } from '../../hooks/usePointerGlow';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const listings = ['Listing 01', 'Listing 02', 'Listing 03'];
const filters = ['All', 'Filtered', 'Selected'];
const flow = [[KeyRound, 'Authentication'], [MapPin, 'Listings'], [Search, 'Search'], [CalendarCheck, 'Booking']] as const;

export function RoomRentVisual() {
  const [active, setActive] = useState(0);
  const [filter, setFilter] = useState(0);
  const reduced = useReducedMotion();
  const ref = usePointerGlow<HTMLDivElement>();
  const change = (direction: number) => setActive(value => (value + direction + listings.length) % listings.length);
  return <div className="visual map-visual cinematic-map" ref={ref} tabIndex={0} onKeyDown={event => { if (event.key === 'ArrowRight') change(1); if (event.key === 'ArrowLeft') change(-1); }} aria-label="Interactive RoomRent listing preview. Use left and right arrow keys to change listing.">
    <div className="map-grid" /><motion.svg viewBox="0 0 500 260" aria-hidden="true"><motion.path key={active} d={active === 0 ? 'M25 220C95 180 115 70 215 115S350 220 475 40' : active === 1 ? 'M30 55C125 120 100 220 250 180S380 85 470 130' : 'M28 210C100 90 210 60 280 150S390 220 470 55'} initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .8 }} /></motion.svg>
    <div className="map-pin selected"><MapPin /></div><div className="filter-row">{filters.map((item, index) => <button className={filter === index ? 'active' : ''} onClick={() => setFilter(index)} key={item}><ListFilter size={12} />{item}</button>)}</div>
    <AnimatePresence mode="popLayout">{<motion.div key={active} className="property-card interactive-property" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.7} onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 55) change(info.offset.x < 0 ? 1 : -1); }} initial={reduced ? false : { opacity: 0, x: 60, rotateY: -12 }} animate={{ opacity: 1, x: 0, rotateY: 'var(--tilt-y)', rotateX: 'var(--tilt-x)' }} exit={{ opacity: 0, x: -60, rotateY: 12 }} transition={{ type: 'spring', stiffness: 230, damping: 23 }}><div className="property-image"><span>{String(active + 1).padStart(2, '0')}</span></div><div><b>{listings[active]}</b><span>{filters[filter]} property state</span></div></motion.div>}</AnimatePresence>
    <div className="listing-controls"><button onClick={() => change(-1)} aria-label="Previous listing"><ChevronLeft /></button><span>{active + 1} / {listings.length}</span><button onClick={() => change(1)} aria-label="Next listing"><ChevronRight /></button></div>
    <div className="rental-flow">{flow.map(([Icon, label], index) => <motion.span key={label} initial={reduced ? false : { opacity: .25 }} whileInView={{ opacity: 1 }} transition={{ delay: index * .16 }}><Icon />{label}{index < flow.length - 1 && <i />}</motion.span>)}</div>
  </div>;
}
