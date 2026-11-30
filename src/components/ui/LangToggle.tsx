'use client';

import { motion } from 'framer-motion';

interface LangToggleProps {
  locale: 'en' | 'fr';
  onToggle: () => void;
}

export default function LangToggle({ locale, onToggle }: LangToggleProps) {
  return (
    <motion.button
      onClick={onToggle}
      className="relative px-3 py-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] font-mono text-xs tracking-widest text-white/60 uppercase transition-all duration-300 hover:border-violet-500/30 hover:text-violet-400 hover:bg-white/[0.04]"
      whileTap={{ scale: 0.95 }}
      aria-label={locale === 'en' ? 'Switch to French' : 'Switch to English'}
    >
      {locale === 'en' ? 'FR' : 'EN'}
    </motion.button>
  );
}
