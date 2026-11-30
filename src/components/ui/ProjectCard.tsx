'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import type { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
  locale: 'en' | 'fr';
}

function StatusBadge({ status }: { status: Project['status'] }) {
  const norm = (status || '').toLowerCase();
  const config = norm.includes('prog')
    ? { label: '◐ In Progress', color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' }
    : norm.includes('plan')
    ? { label: '○ Planned', color: 'text-white/40 bg-white/5 border-white/10' }
    : { label: '● Completed', color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${config.color}`}>
      {config.label}
    </span>
  );
}

export default function ProjectCard({ project, index, locale }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-violet-500/30 hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.15)]">
        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="flex flex-col lg:flex-row">
          {/* Image side */}
          <div className="relative w-full lg:w-2/5 h-56 lg:h-auto min-h-[220px] overflow-hidden">
            <Image
              src={project.image}
              alt={project.title[locale]}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0f]/90 lg:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/90 to-transparent lg:hidden" />
          </div>

          {/* Content side */}
          <div className="flex-1 p-6 lg:p-8 flex flex-col justify-center gap-4">
            {/* Number + Status */}
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-violet-400/60 tracking-widest">
                {project.number}
              </span>
              <StatusBadge status={project.status} />
            </div>

            {/* Title */}
            <h3 className="text-xl lg:text-2xl font-bold text-white transition-colors duration-300 group-hover:text-violet-400">
              {project.title[locale]}
            </h3>

            {/* Description */}
            <p className="text-sm text-white/50 leading-relaxed line-clamp-3">
              {project.description[locale]}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-300/70 bg-cyan-400/5 border border-cyan-400/10 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-white bg-violet-500/10 border border-violet-500/20 rounded-lg transition-all duration-300 hover:bg-violet-500/20 hover:border-violet-500/40"
              >
                {locale === 'fr' ? 'Voir le projet' : 'View project'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              {(project.githubUrl || project.github) && (
                <a
                  href={project.githubUrl || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-white/60 border border-white/[0.08] rounded-lg transition-all duration-300 hover:text-white hover:border-violet-400/40"
                >
                  GitHub
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              )}
              {project.youtubeUrl && (
                <a
                  href={project.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-rose-300/80 border border-rose-500/20 bg-rose-500/5 rounded-lg transition-all duration-300 hover:text-rose-200 hover:border-rose-400/50 hover:bg-rose-500/10"
                >
                  YouTube
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export { StatusBadge };
