'use client';

import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { skills, type SkillContext } from '@/data/skills';

const iconMap: Record<string, React.ReactNode> = {
  terminal: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
  ),
  network: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
  ),
  identity: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
  ),
  monitoring: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
  ),
  offensive: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
  ),
  cloud: (
    <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
  ),
};

const contextBadge: Record<SkillContext, { label: { en: string; fr: string }; classes: string }> = {
  field: {
    label: { en: 'Field / Prod', fr: 'Terrain' },
    classes: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  },
  lab: {
    label: { en: 'Lab Proven', fr: 'Lab Documenté' },
    classes: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
  },
  learning: {
    label: { en: 'Learning', fr: 'En cours' },
    classes: 'text-indigo-300 bg-indigo-400/10 border-indigo-400/30',
  },
};

export default function Skills() {
  const { locale, t } = useI18n();

  return (
    <section id="competences" className="py-28 px-6 relative bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="02"
          label={{ en: 'TECHNICAL SKILLS', fr: 'COMPÉTENCES TECHNIQUES' }}
          title={{
            en: 'Tools Backed by Real Context',
            fr: 'Compétences Prouvées par la Pratique',
          }}
          subtitle={{
            en: 'Every tool listed here has been applied in production internships or documented in my lab.',
            fr: 'Chaque outil ci-dessous a été utilisé en stage terrain ou documenté dans mon lab.',
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, idx) => {
            const isLearning = skill.status === 'learning';
            return (
              <ScrollReveal key={skill.id} delay={idx * 0.08}>
                <div
                  className={`h-full rounded-2xl border p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                    isLearning
                      ? 'border-indigo-500/20 bg-indigo-500/[0.02] hover:border-indigo-500/40'
                      : 'border-white/[0.08] bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-500/[0.02]'
                  }`}
                >
                  <div>
                    {/* Head */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isLearning
                              ? 'bg-indigo-500/10 text-indigo-400'
                              : 'bg-violet-500/10 text-violet-400'
                          }`}
                        >
                          {iconMap[skill.icon] || iconMap.terminal}
                        </div>
                        <h3 className="font-bold text-white text-base">
                          {t(skill.title)}
                        </h3>
                      </div>

                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          isLearning
                            ? 'text-indigo-400 bg-indigo-400/10 border border-indigo-400/30'
                            : 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/30'
                        }`}
                      >
                        {isLearning ? (
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                            {t({ en: 'In Progress', fr: 'En Cours' })}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            {t({ en: 'Active', fr: 'Actif' })}
                          </span>
                        )}
                      </span>
                    </div>

                    {/* Concise use-case description */}
                    <p className="text-xs text-white/55 leading-relaxed mb-5">
                      {t(skill.description)}
                    </p>
                  </div>

                  {/* Proof-backed items (no arbitrary %) */}
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
                    {skill.items.map((item) => {
                      const badge = contextBadge[item.context];
                      return (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.02] border border-white/[0.04] px-3 py-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white/90 truncate">
                              {item.label}
                            </p>
                            <p className="text-[11px] font-mono text-white/45 truncate">
                              {t(item.proof)}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 text-[10px] font-mono px-2 py-0.5 rounded border ${badge.classes}`}
                          >
                            {t(badge.label)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
