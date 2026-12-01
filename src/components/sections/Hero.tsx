'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useI18n } from '@/lib/i18n';
import ParticlesBg from '@/components/ui/ParticlesBg';

export default function Hero() {
  const { locale, t } = useI18n();

  const heroRotations = [
    {
      en: "Bachelor's Student — Systems & Network Security",
      fr: 'Étudiant en Licence Sécurité des Systèmes & Réseaux',
    },
    {
      en: 'Enterprise Home Lab: AD, pfSense, WEF & Suricata',
      fr: 'Home Lab d’entreprise : AD, pfSense, WEF & Suricata',
    },
    {
      en: '2 Field Internships: Healthcare IT (CHUD-B/A) & CIFIE',
      fr: '2 stages terrain : Hôpital CHUD-B/A & CIFIE',
    },
    {
      en: 'Technical Creator on YouTube @CyberRodrigue',
      fr: 'Créateur de contenu technique sur YouTube @CyberRodrigue',
    },
  ];

  const [rotationIndex, setRotationIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRotationIndex((prev) => (prev + 1) % heroRotations.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [heroRotations.length]);

  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden"
    >
      {/* Constellation background */}
      <ParticlesBg />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e1e4a_1px,transparent_1px)] [background-size:28px_28px] opacity-20 pointer-events-none" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto w-full text-center sm:text-left">
        {/* Mini Avatar + Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-3.5 mb-6"
        >
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-violet-500/50 shadow-[0_0_15px_rgba(139,92,246,0.3)] shrink-0">
            <Image
              src="/images/profil.png"
              alt="Rodrigue Balogou"
              fill
              sizes="48px"
              className="object-cover object-top"
              priority
            />
          </div>
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md text-xs font-mono text-violet-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#22d3ee]" />
            <span>{t(heroRotations[rotationIndex])}</span>
          </div>
        </motion.div>

        {/* Clear & Credible Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-5"
        >
          {locale === 'en' ? (
            <>
              Systems &amp; Security Administrator.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Building practical, hardened infrastructures.
              </span>
            </>
          ) : (
            <>
              Administrateur Systèmes &amp; Sécurité.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                Je conçois, durcis et supervise des infrastructures réelles.
              </span>
            </>
          )}
        </motion.h1>

        {/* Concise, factual intro */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed mb-8 font-normal"
        >
          {t({
            en: 'Between production internships (CHUD-B/A, CIFIE) and a lab documented on GitHub and YouTube, I built solid habits in clean configuration, hardening, and monitoring (pfSense, AD, Suricata, Zabbix). Available to join an Infrastructure, Systems, or SOC team.',
            fr: 'Entre stages en production (CHUD-B/A, CIFIE) et lab documenté sur GitHub et YouTube, j’ai pris l’habitude de configurer proprement, durcir et superviser (pfSense, AD, Suricata, Zabbix). Disponible pour rejoindre une équipe Infrastructure, Systèmes ou SOC.',
          })}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center gap-3.5 mb-10"
        >
          <a
            href="#projets"
            className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs tracking-wider uppercase shadow-md shadow-violet-600/30 transition-all flex items-center gap-2"
          >
            <span>{t({ en: 'View Projects', fr: 'Voir les Projets' })}</span>
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </a>

          <a
            href="#lab-architecture"
            className="px-5 py-3 rounded-xl border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 font-semibold text-xs tracking-wider uppercase hover:bg-cyan-400/10 hover:border-cyan-400 transition-all flex items-center gap-2"
          >
            <span>{t({ en: 'Interactive Lab', fr: 'Topologie du Lab' })}</span>
          </a>

          <a
            href="/CV_Rodrigue_BALOGOU.pdf"
            download
            className="px-5 py-3 rounded-xl border border-white/10 bg-white/[0.02] text-white/80 hover:text-white hover:border-white/20 text-xs font-mono transition-all flex items-center gap-2"
          >
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            <span>{t({ en: 'Resume (PDF)', fr: 'Mon CV (PDF)' })}</span>
          </a>
        </motion.div>

        {/* Quick Highlights Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2 text-xs font-mono text-white/50"
        >
          <span className="text-violet-400 font-semibold mr-1">{t({ en: 'CORE STACK:', fr: 'COMPÉTENCES CLÉS :' })}</span>
          {['Active Directory', 'pfSense', 'GPO', 'WSUS', 'WEF', 'Suricata IDS/IPS', 'Zabbix', 'Linux / Ubuntu'].map((item) => (
            <span
              key={item}
              className="px-2.5 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-white/70"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
