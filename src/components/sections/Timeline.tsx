'use client';

import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { timeline, certifications } from '@/data/timeline';

const typeColorMap: Record<string, { bg: string; text: string; border: string; label: { en: string; fr: string } }> = {
  education: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/30',
    label: { en: 'Education', fr: 'Formation' },
  },
  work: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    label: { en: 'Internship', fr: 'Stage Terrain' },
  },
  lab: {
    bg: 'bg-violet-500/10',
    text: 'text-violet-400',
    border: 'border-violet-500/30',
    label: { en: 'Lab', fr: 'Lab' },
  },
};

export default function Timeline() {
  const { locale, t } = useI18n();

  const metrics = [
    { value: '2', label: { en: 'Field Internships', fr: 'Stages Terrain' } },
    { value: '6', label: { en: 'Certifications', fr: 'Certifications' } },
    { value: '7+', label: { en: 'Lab Architectures', fr: 'Modules Lab' } },
    { value: '15+', label: { en: 'YouTube Tutorials', fr: 'Tutos Vidéo YouTube' } },
  ];

  return (
    <section id="activite" className="py-28 px-6 relative bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          number="03"
          label={{ en: 'PATHWAY & CERTIFICATIONS', fr: 'PARCOURS & CERTIFICATIONS' }}
          title={{
            en: 'Experience, Education & Credentials',
            fr: 'Expériences, Formation & Certifications',
          }}
          subtitle={{
            en: 'Reverse-chronological pathway from current multi-site labs down to university foundations.',
            fr: 'Parcours antéchronologique, des labs actuels jusqu’à la formation universitaire.',
          }}
          locale={locale}
        />

        {/* Block A: Reverse-Chronological Timeline (Labs, Internships, Education) */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/[0.08] space-y-8 mb-20">
          {timeline.map((item, idx) => {
            const style = typeColorMap[item.type] || typeColorMap.lab;

            return (
              <ScrollReveal key={item.id} delay={idx * 0.06}>
                <div className="relative group">
                  {/* Node Dot on Timeline */}
                  <div
                    className={`absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#050510] border-2 flex items-center justify-center text-xs shadow-md transition-transform group-hover:scale-125 ${style.border}`}
                  >
                    <span className="text-[11px]">{item.icon}</span>
                  </div>

                  <div
                    className={`p-5 sm:p-6 rounded-2xl border transition-all space-y-2 ${
                      item.inProgress
                        ? 'border-indigo-500/30 bg-indigo-500/[0.03] hover:border-indigo-400/50'
                        : 'border-white/[0.06] bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-500/[0.02]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider border ${style.bg} ${style.text} ${style.border}`}
                        >
                          {t(style.label)}
                        </span>
                        {item.inProgress && (
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider text-indigo-300 bg-indigo-500/15 border border-indigo-400/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                            {t({ en: 'In Progress', fr: 'En cours' })}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono text-cyan-400/80">
                        {t(item.date)}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-violet-400 transition-colors">
                      {t(item.title)}
                    </h3>

                    <p className="text-sm text-white/60 leading-relaxed">
                      {t(item.description)}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Block B: Dedicated Certifications & Continuous Practice Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
              {t({ en: 'CERTIFICATIONS & PRACTICE', fr: 'CERTIFICATIONS & PRATIQUE' })}
            </span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certifications.map((group, idx) => (
              <ScrollReveal key={group.id} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 hover:border-cyan-400/30 transition-all space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{group.icon}</span>
                    <h4 className="text-sm font-bold text-white leading-tight">
                      {group.issuer}
                    </h4>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                    {group.items.map((cert) => (
                      <li
                        key={cert.en}
                        className="text-xs text-white/70 flex items-start gap-2 leading-snug"
                      >
                        <span className="text-cyan-400 shrink-0 mt-0.5">✓</span>
                        <span>{t(cert)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Block C: High-Impact Proof Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((m, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div className="p-4 sm:p-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] text-center hover:border-violet-500/40 hover:-translate-y-1 transition-all">
                <p className="text-3xl sm:text-4xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 mb-2">
                  {m.value}
                </p>
                <p className="text-[11px] sm:text-xs font-mono text-white/50 uppercase tracking-wider break-words">
                  {t(m.label)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
