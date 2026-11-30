'use client';

import { useI18n } from '@/lib/i18n';

export default function Footer() {
  const { locale, t } = useI18n();

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/rodrigue-balogou-73329a349',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      url: 'https://github.com/Rodrigue-BALOGOU',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@CyberRodrigue',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/22961866950',
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 0C5.394 0 .009 5.385.009 12.022c0 2.118.552 4.186 1.602 6.007L.004 24l6.143-1.611a12.01 12.01 0 0 0 5.884 1.527h.005c6.636 0 12.021-5.385 12.021-12.022A12.028 12.028 0 0 0 12.031 0zm0 21.928h-.004a9.972 9.972 0 0 1-5.088-1.393l-.365-.216-3.778.991 1.008-3.684-.237-.377a9.96 9.96 0 0 1-1.536-5.227c0-5.508 4.482-9.99 9.994-9.99a9.957 9.957 0 0 1 7.069 2.929 9.948 9.948 0 0 1 2.924 7.065c-.001 5.51-4.483 9.992-9.989 9.992zm5.474-7.472c-.3-.15-1.776-.877-2.051-.977-.275-.1-.475-.15-.675.15-.2.3-.775.977-.95 1.177-.175.2-.35.225-.65.075-.3-.15-1.266-.467-2.411-1.488-.891-.795-1.492-1.777-1.667-2.077-.175-.3-.019-.462.131-.611.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.627-.925-2.227-.243-.585-.49-.506-.675-.515-.175-.008-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.027-1.05 2.504 0 1.478 1.075 2.904 1.225 3.104.15.2 2.115 3.23 5.123 4.531.716.31 1.275.495 1.71.634.719.229 1.373.197 1.89.12.578-.087 1.776-.726 2.026-1.428.25-.701.25-1.303.175-1.428-.075-.125-.275-.2-.575-.35z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="border-t border-white/[0.08] bg-[#030308] text-white/70 pt-16 pb-12" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-14 border-b border-white/[0.06]">
          {/* Col 1: Identity & Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-base font-bold text-white">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_8px_#8b5cf6]" />
              Rodrigue Balogou
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm">
              {t({
                en: 'Systems & security administrator specializing in Active Directory hardening, pfSense network segmentation, WEF telemetry, and threat detection. Creator of CyberRodrigue.',
                fr: "Administrateur systèmes & sécurité spécialisé dans le durcissement Active Directory, la segmentation réseau pfSense, la télémétrie WEF et la détection d'intrusions. Créateur de CyberRodrigue.",
              })}
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              <span>Parakou, Bénin · Remote Worldwide</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-10 h-10 rounded-lg border border-white/[0.08] bg-white/[0.02] flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/30 hover:bg-cyan-400/5 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-violet-400 mb-4 font-semibold">
                {t({ en: 'Explore', fr: 'Explorer' })}
              </p>
              <ul className="space-y-2.5">
                <li><a href="#accueil" className="hover:text-white transition-colors">{t({ en: 'Home', fr: 'Accueil' })}</a></li>
                <li><a href="#apropos" className="hover:text-white transition-colors">{t({ en: 'About', fr: 'À propos' })}</a></li>
                <li><a href="#projets" className="hover:text-white transition-colors">{t({ en: 'Projects', fr: 'Projets' })}</a></li>
                <li><a href="#competences" className="hover:text-white transition-colors">{t({ en: 'Skills', fr: 'Compétences' })}</a></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-violet-400 mb-4 font-semibold">
                {t({ en: 'Resources', fr: 'Ressources' })}
              </p>
              <ul className="space-y-2.5">
                <li><a href="#lab-architecture" className="hover:text-white transition-colors">{t({ en: 'Lab Architecture', fr: 'Architecture Lab' })}</a></li>
                <li><a href="#activite" className="hover:text-white transition-colors">{t({ en: 'Timeline & Proof', fr: 'Parcours & Preuves' })}</a></li>
                <li><a href="/CV_Rodrigue_BALOGOU.pdf" download className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 font-mono text-xs text-cyan-400/90">
                  <span>CV PDF</span>
                  <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">{t({ en: 'Contact', fr: 'Contact' })}</a></li>
              </ul>
            </div>
          </div>

          {/* Col 3: Availability & Contact CTA */}
          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold">
              {t({ en: 'Recruitment Status', fr: 'Statut Recrutement' })}
            </p>
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t({ en: 'Available Immediately', fr: 'Disponible Immédiatement' })}</span>
              </div>
              <p className="text-xs text-white/50">
                {t({
                  en: 'Seeking Internship / Apprenticeship / SecOps / SOC Analyst roles (Benin, France or Remote).',
                  fr: 'Recherche Stage / Alternance / SecOps / Analyste SOC (Bénin, France ou Télétravail).',
                })}
              </p>
            </div>
            <a
              href="mailto:Balogourodrigue2@gmail.com"
              className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity"
            >
              <span>{t({ en: 'Direct Inquiries', fr: 'Me contacter directement' })}</span>
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <div>
            {t({
              en: 'Engineered with Next.js & Tailwind · CyberSec Lab Production',
              fr: 'Conçu avec Next.js & Tailwind · Production CyberSec Lab',
            })}
          </div>
          <div>© 2026 Rodrigue Balogou. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
