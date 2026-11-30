'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrollReveal from '@/components/ui/ScrollReveal';
import CvModal from '@/components/ui/CvModal';

export default function About() {
  const { locale, t } = useI18n();
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const pillars = [
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      title: {
        en: 'Uptime & Segmentation',
        fr: 'Continuité & Cloisonnement',
      },
      desc: {
        en: 'Prevent incident spread through 5-zone pfSense segmentation, VLANs, and Cisco/MikroTik maintenance.',
        fr: 'Limiter la propagation d’incidents par découpage VLAN/pfSense et maîtrise Cisco/MikroTik.',
      },
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: {
        en: 'Access Hardening',
        fr: 'Durcissement des Accès',
      },
      desc: {
        en: 'Shrink attack surface: least-privilege AD, strict GPOs, NTFS ACLs, and AppLocker.',
        fr: 'Réduire la surface d’attaque : moindre privilège AD, GPO strictes, droits NTFS et AppLocker.',
      },
    },
    {
      icon: (
        <svg width="22" height="22" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: {
        en: 'Visibility & Procedures',
        fr: 'Détection & Transmission',
      },
      desc: {
        en: 'Spot outages and intrusions early (Zabbix, WEF, Suricata) and leave clear documentation.',
        fr: 'Voir pannes et attaques tôt (Zabbix, WEF, Suricata) et laisser des procédures claires.',
      },
    },
  ];

  return (
    <section id="apropos" className="py-28 px-6 relative bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="00"
          label={{ en: 'ABOUT ME', fr: 'À PROPOS' }}
          title={{ en: 'Background & Field Method', fr: 'Parcours & Méthode Terrain' }}
          subtitle={{
            en: 'What I have already handled in production, and how I work day to day.',
            fr: 'Ce que j’ai déjà géré en production, et comment je travaille au quotidien.',
          }}
          locale={locale}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Card / Avatar Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <ScrollReveal direction="left">
              <div className="relative group">
                {/* Glow rings */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-400 opacity-30 blur-xl group-hover:opacity-60 transition duration-500" />
                
                <div className="relative w-72 h-88 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c1c]">
                  <Image
                    src="/images/profil.png"
                    alt="Rodrigue Balogou"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510] via-transparent to-transparent opacity-80" />

                  {/* Corner cyber markings */}
                  <div className="absolute top-3 left-3 text-[10px] font-mono text-cyan-400/80 bg-black/60 px-2 py-0.5 rounded border border-cyan-400/30">
                    SYS-ID: BALOGOU.R
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 text-center">
                    <p className="text-white font-bold text-sm tracking-wide">Rodrigue Balogou</p>
                    <p className="text-xs font-mono text-violet-300">
                      {t({
                        en: 'Systems & Security Administrator',
                        fr: 'Administrateur Systèmes & Sécurité',
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status card below avatar */}
              <div className="mt-6 w-full max-w-xs p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md space-y-2 text-xs font-mono">
                <div className="flex justify-between text-white/50">
                  <span>LOCATION:</span>
                  <span className="text-white">Benin (UTC+1) / Remote</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>DEGREE:</span>
                  <span className="text-cyan-400">Licence RSSR</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>CERTIFIED:</span>
                  <span className="text-violet-400">Cisco NetAcad (Cyber &amp; IT)</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Narrative Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal direction="right">
              <h3 className="text-2xl font-bold text-white leading-snug">
                {locale === 'en' ? (
                  <>
                    Understand the field, isolate risks, and{' '}
                    <span className="text-violet-400">deliver documented infrastructure</span>.
                  </>
                ) : (
                  <>
                    Comprendre le terrain, isoler les risques et{' '}
                    <span className="text-violet-400">livrer une infra documentée</span>.
                  </>
                )}
              </h3>

              <div className="space-y-4 text-white/75 text-sm sm:text-base leading-relaxed">
                <p>
                  {t({
                    en: 'While pursuing my B.Sc. in Systems & Network Security (Les Cours Sonou), I learned that production networks rarely match textbooks. At CHUD-B/A hospital, where downtime disrupts medical care, I handled patching, IP/DHCP troubleshooting, and Cisco 2960 switch configurations. At CIFIE, I ran IT support, configured MikroTik routing, and built two internal web tools.',
                    fr: 'En Licence Sécurité des Systèmes & Réseaux (Les Cours Sonou), j’ai vite vu qu’un réseau en production ne ressemble pas aux manuels. Au CHUD-B/A, où une coupure bloque des services médicaux, j’ai géré le brassage, le dépannage IP/DHCP et les switchs Cisco 2960. Chez CIFIE, j’ai assuré le support parc, le routage MikroTik et livré deux outils web internes.',
                  })}
                </p>
                <p>
                  {t({
                    en: 'To bridge coursework and enterprise reality, I validate every concept in a full lab: 5-zone pfSense segmentation, GPO-hardened Active Directory, WEF log forwarding, Zabbix monitoring, and Suricata detection against Kali scans. Everything is verifiable on GitHub and walked through on @CyberRodrigue.',
                    fr: 'Pour combler l’écart entre les cours et l’entreprise, je teste chaque brique en lab réel : segmentation pfSense 5 zones, Active Directory durci par GPO, centralisation WEF, supervision Zabbix et détection Suricata face à des scans Kali. Tout est vérifiable sur GitHub et expliqué en vidéo sur @CyberRodrigue.',
                  })}
                </p>
              </div>

              {/* 3 Strategic Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                {pillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-500/[0.03] transition-all space-y-2"
                  >
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                    <h4 className="text-sm font-semibold text-white">{t(pillar.title)}</h4>
                    <p className="text-xs text-white/50 leading-relaxed">{t(pillar.desc)}</p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setCvModalOpen(true)}
                  className="px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs tracking-wider uppercase transition-colors flex items-center gap-2"
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <span>{t({ en: 'View Resume (CV)', fr: 'Consulter le CV' })}</span>
                </button>

                <a
                  href="/CV_Rodrigue_BALOGOU.pdf"
                  download
                  className="px-4 py-2.5 rounded-lg border border-white/10 hover:border-cyan-400/40 text-white/80 hover:text-white font-mono text-xs transition-colors flex items-center gap-2"
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  <span>PDF Download</span>
                </a>

                <a
                  href="#contact"
                  className="px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/30 text-white/80 hover:text-white font-mono text-xs transition-colors"
                >
                  {t({ en: 'Get in Touch', fr: 'Prendre Contact' })}
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* CV Modal */}
      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </section>
  );
}
