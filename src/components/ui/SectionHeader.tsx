'use client';

import ScrollReveal from './ScrollReveal';

interface SectionHeaderProps {
  number: string;
  label: { en: string; fr: string };
  title: { en: string; fr: string };
  subtitle?: { en: string; fr: string };
  locale: 'en' | 'fr';
}

export default function SectionHeader({
  number,
  label,
  title,
  subtitle,
  locale,
}: SectionHeaderProps) {
  return (
    <ScrollReveal>
      <div className="relative pl-6 mb-16">
        {/* Left accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 to-violet-500/0" />

        {/* Number + Label */}
        <div className="flex items-center gap-3 mb-3">
          <span className="font-mono text-xs text-cyan-400 tracking-widest uppercase">
            {number}
          </span>
          <span className="w-8 h-px bg-cyan-400/30" />
          <span className="font-mono text-xs text-cyan-400/70 tracking-widest uppercase">
            {label[locale]}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
          {title[locale]}
        </h2>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm text-white/40 max-w-xl leading-relaxed">
            {subtitle[locale]}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}
