'use client';

import { useState } from 'react';
import { useI18n } from '@/lib/i18n';
import SectionHeader from '@/components/ui/SectionHeader';
import ProjectCard from '@/components/ui/ProjectCard';
import SecondaryProjectCard from '@/components/ui/SecondaryProjectCard';
import GalleryModal from '@/components/ui/GalleryModal';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { projects, secondaryProjects, devProjects } from '@/data/projects';
import type { ProjectImage, SecondaryProject } from '@/types/project';

export default function Projects() {
  const { locale, t } = useI18n();
  const [activeGalleryImages, setActiveGalleryImages] = useState<ProjectImage[]>([]);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const handleOpenGallery = (images?: ProjectImage[]) => {
    if (images && images.length > 0) {
      setActiveGalleryImages(images);
      setGalleryOpen(true);
    }
  };

  return (
    <section id="projets" className="py-28 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          number="01"
          label={{ en: 'PORTFOLIO PROJECTS', fr: 'PROJETS DU PORTFOLIO' }}
          title={{
            en: 'Enterprise Lab & Practical Works',
            fr: 'Home Lab Entreprise & Travaux Pratiques',
          }}
          subtitle={{
            en: 'Iterative construction of an attack-resilient corporate network with multi-tier defense.',
            fr: "Construction itérative d'un réseau d'entreprise résilient aux cyberattaques avec défense en profondeur.",
          }}
          locale={locale}
        />

        {/* 3 Featured Projects */}
        <div className="space-y-10 mb-24">
          {projects.map((proj, idx) => (
            <ProjectCard
              key={proj.slug}
              project={proj}
              index={idx}
              locale={locale}
            />
          ))}
        </div>

        {/* Secondary Experimental Work & Proofs */}
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.015] p-8 sm:p-12 backdrop-blur-xl mb-20">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 font-semibold">
              {t({ en: 'EVIDENCE & LAB MODULES', fr: 'PREUVES & MODULES DE LAB' })}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              {t({
                en: 'Deep-dive Infrastructures & Telemetry Proofs',
                fr: 'Infrastructures Détaillées & Preuves de Télémétrie',
              })}
            </h3>
            <p className="text-sm text-white/50 mt-1 max-w-2xl">
              {t({
                en: 'Specific modules deployed within the lab with functional configurations and screenshot captures.',
                fr: 'Modules spécifiques déployés au cœur du lab avec configurations réelles et captures d’écran.',
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {secondaryProjects.map((secProj) => (
              <SecondaryProjectCard
                key={secProj.id || secProj.title.en}
                project={secProj as SecondaryProject}
                locale={locale}
                onViewScreenshots={(imgs) => handleOpenGallery(imgs)}
              />
            ))}
          </div>
        </div>

        {/* Web Engineering Section */}
        <ScrollReveal>
          <div className="pt-8">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-white/[0.08]" />
              <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
                {t({ en: 'Full-Stack Software Engineering', fr: 'Ingénierie Logicielle & Web' })}
              </span>
              <div className="h-px flex-1 bg-white/[0.08]" />
            </div>

            <p className="text-sm text-white/50 mb-6 max-w-xl">
              {t({
                en: 'Production web and mobile applications developed for enterprise workflows and internship capstones.',
                fr: 'Applications web et mobiles conçues pour des besoins opérationnels et projets de fin de stage.',
              })}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {devProjects.map((app) => (
                <div
                  key={app.title}
                  className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-violet-500/30 transition-all space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{app.icon}</span>
                      <h4 className="text-lg font-bold text-white">{app.title}</h4>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        app.badge.type === 'live'
                          ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/30'
                          : 'bg-cyan-400/10 text-cyan-400 border border-cyan-400/30'
                      }`}
                    >
                      {t(app.badge.text)}
                    </span>
                  </div>

                  <p className="text-sm text-white/60 leading-relaxed">
                    {t(app.description)}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {app.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-violet-400/40 text-xs font-mono text-white/80 hover:text-white transition-colors"
                      >
                        <span>{t(link.label)}</span>
                        <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Gallery Modal */}
      <GalleryModal
        images={activeGalleryImages}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        locale={locale}
      />
    </section>
  );
}
