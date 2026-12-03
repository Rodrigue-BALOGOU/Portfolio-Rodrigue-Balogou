'use client';

import { useState, useEffect } from 'react';
import { useI18n } from '@/lib/i18n';
import ThemeToggle from '@/components/ui/ThemeToggle';
import LangToggle from '@/components/ui/LangToggle';

export default function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  const navLinks = [
    { href: '#accueil', label: { en: 'Home', fr: 'Accueil' } },
    { href: '#apropos', label: { en: 'About', fr: 'À propos' } },
    { href: '#projets', label: { en: 'Projects', fr: 'Projets' } },
    { href: '#competences', label: { en: 'Skills', fr: 'Compétences' } },
    { href: '#activite', label: { en: 'Experience', fr: 'Parcours' } },
    { href: '#contact', label: { en: 'Contact', fr: 'Contact' } },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['accueil', 'apropos', 'projets', 'competences', 'activite', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 py-3.5 lg:py-4 ${
        scrolled
          ? 'bg-[#050510]/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/20'
          : 'bg-[#050510]/85 backdrop-blur-md border-b border-white/[0.06] lg:bg-transparent lg:backdrop-blur-none lg:border-b-0'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* Brand */}
        <a
          href="#accueil"
          onClick={(e) => handleScrollTo(e, '#accueil')}
          className="group flex items-center gap-2 sm:gap-2.5 font-mono text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-violet-500 shadow-[0_0_10px_#8b5cf6] group-hover:scale-125 transition-transform shrink-0" />
          <span className="group-hover:text-violet-400 transition-colors">Rodrigue Balogou</span>
          <span className="hidden sm:inline-flex text-xs px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 font-normal">
            SOC / SecOps
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-white/70">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative py-1 transition-colors duration-200 hover:text-white ${
                    isActive ? 'text-violet-400 font-semibold' : ''
                  }`}
                >
                  {t(link.label)}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" />
                  )}
                </a>
              </li>
            );
          })}
          <li>
            <a
              href="/cv"
              className="px-3.5 py-1 rounded-lg border border-violet-500/40 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20 text-xs font-mono uppercase tracking-wider font-semibold transition-all inline-flex items-center"
            >
              <span>CV</span>
            </a>
          </li>
        </ul>

        {/* Actions (Lang, Theme, Mobile toggle) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <LangToggle locale={locale} onToggle={() => setLocale(locale === 'en' ? 'fr' : 'en')} />
          <ThemeToggle />

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg border border-white/[0.08] text-white/70 hover:text-white hover:border-violet-500/30"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/[0.08] bg-[#050510]/95 backdrop-blur-xl px-6 py-6 transition-all duration-300">
          <ul className="flex flex-col gap-4 text-sm font-medium text-white/70">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className={`block py-1.5 transition-colors ${
                      isActive ? 'text-violet-400 font-semibold' : 'hover:text-white'
                    }`}
                  >
                    {t(link.label)}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 border-t border-white/[0.08]">
              <a
                href="/cv"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-violet-600/20 border border-violet-500/40 text-violet-300 text-xs font-mono font-semibold"
              >
                <span>Curriculum Vitae (CV)</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
