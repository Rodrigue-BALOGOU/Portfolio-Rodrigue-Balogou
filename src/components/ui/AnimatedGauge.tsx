'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedGaugeProps {
  label: string;
  value: number;
  isLearning?: boolean;
  delay?: number;
}

export default function AnimatedGauge({
  label,
  value,
  isLearning = false,
  delay = 0,
}: AnimatedGaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div ref={ref} className="group flex items-center gap-4">
      {/* Label */}
      <span className="w-28 shrink-0 text-xs font-mono text-white/50 uppercase tracking-wider">
        {label}
      </span>

      {/* Track */}
      <div className="relative flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
        {/* Fill */}
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full ${
            isLearning
              ? 'bg-gradient-to-r from-indigo-600 to-indigo-400'
              : 'bg-gradient-to-r from-violet-500 to-cyan-400'
          }`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${clampedValue}%` } : { width: 0 }}
          transition={{
            duration: 1.2,
            delay: delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      </div>

      {/* Percentage */}
      <motion.span
        className="w-10 text-right text-xs font-mono text-white/40"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.4, delay: delay + 0.8 }}
      >
        {clampedValue}%
      </motion.span>
    </div>
  );
}
