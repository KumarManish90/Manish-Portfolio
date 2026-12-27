
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Radio } from 'lucide-react';
import { useRef } from 'react';

import type { Project } from '../../data/portfolio';
import { useReducedMotion } from '../../hooks/useReducedMotion';

import { TechBadge } from '../ui/TechBadge';
import { SolarVisual } from './SolarVisual';
import { RoomRentVisual } from './RoomRentVisual';
import { CampusNetworkVisual } from './CampusNetworkVisual';
import { MathsWallahVisual } from './MathsWallahVisual';

export function ProjectSection({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const artY = useTransform(
    scrollYProgress,
    [0, 1],
    [reduced ? 0 : 60, reduced ? 0 : -60]
  );

  const visual =
    project.theme === 'solar' ? (
      <SolarVisual />
    ) : project.theme === 'space' ? (
      <RoomRentVisual />
    ) : project.theme === 'maths' ? (
      <MathsWallahVisual />
    ) : (
      <CampusNetworkVisual />
    );

  return (
    <article
      id={project.id}
      ref={ref}
      className={`project project-${project.theme} cinematic-project`}
    >
      <div className="project-copy">
        <motion.span
          className="project-index"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {project.index} / 04
        </motion.span>

        <p className="eyebrow">{project.kicker}</p>

        <h3>{project.title}</h3>

        {project.theme === 'solar' && (
          <motion.span
            className="award mission-award"
            initial={
              reduced
                ? false
                : {
                    clipPath: 'inset(0 100% 0 0)',
                    filter: 'blur(8px)',
                  }
            }
            whileInView={{
              clipPath: 'inset(0 0% 0 0)',
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.25 }}
          >
            <Radio />
            NASA Space Apps Challenge 2025 · Top 10 Finalist
          </motion.span>
        )}

        <p className="project-summary">{project.summary}</p>

        <ul>
          {project.features.map((feature, index) => (
            <motion.li
              key={feature}
              initial={reduced ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <Check size={16} />
              {feature}
            </motion.li>
          ))}
        </ul>

        <div className="stack">
          {project.stack.map((item) => (
            <TechBadge key={item}>{item}</TechBadge>
          ))}
        </div>

        {project.link ? (
          <a
            className="project-link"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.title} live website`}
          >
            View project <ArrowUpRight size={17} />
          </a>
        ) : (
          <span className="project-link disabled" aria-disabled="true">
            Project link coming soon <ArrowUpRight size={17} />
          </span>
        )}
      </div>

      <motion.div
        className="project-art cinematic-art"
        style={{ y: artY }}
      >
        {visual}
      </motion.div>
    </article>
  );
}
