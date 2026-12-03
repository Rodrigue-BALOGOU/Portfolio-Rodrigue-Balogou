'use client';

import { motion } from 'framer-motion';
import type { SecondaryProject } from '@/types/project';

interface SecondaryProjectCardProps {
  project: SecondaryProject;
  locale: 'en' | 'fr';
  onViewScreenshots?: (images: SecondaryProject['images']) => void;
}

function StatusDot({ status }: { status: SecondaryProject['status'] }) {
  const norm = (status || '').toLowerCase();
  const color = norm.includes('prog')
    ? 'bg-amber-400'
    : norm.includes('plan')
    ? 'bg-white/30'
    : 'bg-emerald-400';
  return <span className={`w-1.5 h-1.5 rounded-full ${color}`} />;
}

export default function SecondaryProjectCard({
  project,
  locale,
  onViewScreenshots,
}: SecondaryProjectCardProps) {
  return (
    <motion.div
      className="group relative rounded-xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-5 transition-all duration-500 hover:border-violet-500/20 hover:shadow-[0_0_30px_-12px_rgba(139,92,246,0.1)]"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3 }}
    >
      {/* Icon + Title row */}
      <div className="flex items-start gap-3 mb-3">
        <span className="text-2xl leading-none shrink-0 mt-0.5" role="img" aria-label="project icon">
          {project.icon}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-sm font-semibold text-white truncate transition-colors duration-300 group-hover:text-violet-400">
              {project.title[locale]}
            </h4>
            <StatusDot status={project.status} />
          </div>
          <p className="text-xs text-white/40 leading-relaxed line-clamp-2">
            {project.description[locale]}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider text-white/30 bg-white/[0.03] border border-white/[0.05] rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {project.images && project.images.length > 0 && onViewScreenshots && (
          <button
            onClick={() => onViewScreenshots(project.images)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-300/70 bg-cyan-400/5 border border-cyan-400/10 rounded-md transition-all duration-300 hover:bg-cyan-400/10 hover:border-cyan-400/20"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            {locale === 'fr' ? 'Voir' : 'View'}
          </button>
        )}
        {(project.githubUrl || project.github) && (
          <a
            href={project.githubUrl || project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-white/50 border border-white/[0.08] rounded-md transition-all duration-300 hover:text-white hover:border-violet-400/40"
          >
            GitHub
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        )}
        {project.youtubeUrl && (
          <a
            href={project.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-rose-300/75 border border-rose-500/20 bg-rose-500/5 rounded-md transition-all duration-300 hover:text-rose-200 hover:border-rose-400/40"
          >
            YouTube
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-white/30 border border-white/[0.05] rounded-md transition-all duration-300 hover:text-white/60 hover:border-white/15"
          >
            Demo
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        )}
      </div>
    </motion.div>
  );
}
