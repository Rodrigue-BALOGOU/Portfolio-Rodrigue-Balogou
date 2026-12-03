'use client';

import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function Activity() {
  const { locale, t } = useI18n();

  const activityCards = [
    {
      platform: 'LinkedIn',
      badge: { en: 'Weekly SecOps Insights', fr: 'Partages Hebdo SecOps' },
      title: { en: 'Technical Analyses & Home Lab Updates', fr: 'Analyses Techniques & Retours de Lab' },
      desc: {
        en: 'Write-ups on Active Directory hardening, Zabbix monitoring, WEF logs, and MikroTik labs.',
        fr: 'Retours d’expérience sur le durcissement AD, la supervision Zabbix, WEF et MikroTik.',
      },
      linkText: { en: 'Read LinkedIn Articles', fr: 'Lire mes Publications' },
      url: 'https://www.linkedin.com/posts/rodrigue-balogou-73329a349_cybersecurity-zabbix-blueteam-share-7461323402847485953-0LnX',
      color: 'from-blue-600/20 to-blue-400/5',
      borderColor: 'border-blue-500/30',
      textColor: 'text-blue-400',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
      ),
    },
    {
      platform: 'GitHub',
      badge: { en: 'Open Source Security Lab', fr: 'Lab de Sécurité Open Source' },
      title: { en: 'Full Lab Infrastructure & PowerShell Scripts', fr: 'Infrastructure Complète & Scripts PowerShell' },
      desc: {
        en: 'Markdown docs, pfSense rule exports, AD architecture schemas, and PowerShell scripts.',
        fr: 'Documentation pas à pas, règles pfSense, schémas Active Directory et scripts PowerShell.',
      },
      linkText: { en: 'Explore Repository', fr: 'Explorer le Dépôt' },
      url: 'https://github.com/Rodrigue-BALOGOU/entreprise-network-security-lab',
      color: 'from-violet-600/20 to-violet-400/5',
      borderColor: 'border-violet-500/30',
      textColor: 'text-violet-400',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" /></svg>
      ),
    },
    {
      platform: 'YouTube',
      badge: { en: 'CyberRodrigue Channel', fr: 'Chaîne CyberRodrigue' },
      title: { en: '15+ Video Demonstrations & Lab Tutorials', fr: '15+ Démonstrations Vidéo & Tutoriels de Lab' },
      desc: {
        en: 'Step-by-step video walkthroughs: Windows Server DC, GPO hardening, FSRM, pfSense, and attack drills.',
        fr: 'Démonstrations vidéo : Windows Server DC, durcissement GPO, FSRM, pfSense et scénarios d’attaque.',
      },
      linkText: { en: 'Watch on YouTube', fr: 'Regarder sur YouTube' },
      url: 'https://www.youtube.com/@CyberRodrigue',
      color: 'from-rose-600/20 to-rose-400/5',
      borderColor: 'border-rose-500/30',
      textColor: 'text-rose-400',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
      ),
    },
  ];

  return (
    <section className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="04"
          label={{ en: 'TECHNICAL ACTIVITY', fr: 'ACTIVITÉ TECHNIQUE' }}
          title={{
            en: 'Continuous Field Sharing & Proof of Work',
            fr: 'Partage Continu & Preuves Concrètes',
          }}
          subtitle={{
            en: 'Beyond resumes: direct access to my repositories, technical videos and architectural debriefs.',
            fr: 'Au-delà du CV : un accès direct à mes dépôts, vidéos explicatives et retours d’expérience.',
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {activityCards.map((card, idx) => (
            <ScrollReveal key={card.platform} delay={idx * 0.1}>
              <div
                className={`h-full rounded-2xl border p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 bg-gradient-to-b ${card.color} ${card.borderColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={card.textColor}>{card.icon}</div>
                    <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full border ${card.borderColor} ${card.textColor}`}>
                      {t(card.badge)}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {t(card.title)}
                  </h3>

                  <p className="text-sm text-white/60 leading-relaxed mb-8">
                    {t(card.desc)}
                  </p>
                </div>

                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/30 text-white font-mono text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2 group"
                >
                  <span>{t(card.linkText)}</span>
                  <svg
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    className="group-hover:translate-x-1 transition-transform"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
