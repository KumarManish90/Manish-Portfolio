
import { motion } from 'framer-motion';

const equations = [
  'a² + b² = c²',
  '∫ f(x) dx',
  'E = mc²',
  'π = 3.14159',
];

export function MathsWallahVisual() {
  return (
    <div className="maths-visual">
      <motion.div
        className="maths-glow"
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="maths-grid">
        {equations.map((equation, index) => (
          <motion.div
            key={equation}
            className={`maths-equation maths-equation-${index + 1}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              y: {
                duration: 3 + index,
                repeat: Infinity,
                ease: 'easeInOut',
              },
              opacity: { duration: 0.8, delay: index * 0.15 },
            }}
          >
            {equation}
          </motion.div>
        ))}
      </div>

      <motion.div
        className="maths-main-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="maths-label">MATHS WALLAH</span>
        <div className="maths-symbol">∑</div>
        <h4>Think. Learn. Solve.</h4>
        <p>Explore the world of mathematics.</p>
        <div className="maths-progress">
          <span />
        </div>
        <small>LEARNING • LOGIC • PROGRESS</small>
      </motion.div>
    </div>
  );
}
