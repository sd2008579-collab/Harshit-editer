import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, ExternalLink, Film, SlidersHorizontal, Sparkles, Code2 } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  WorkCategory,
} from '../data/portfolioData';
import { MrBeastThumbnailVisual } from './MrBeastThumbnailVisual';

interface WorkGallerySectionProps {
  onWatchProject: (project: PortfolioProject) => void;
}

const CATEGORIES: WorkCategory[] = [
  'All',
  'Cinematic',
  'YouTube',
  'Reels & Shorts',
  'Motion Graphics',
  'Thumbnails',
  'Web Development',
];

function CustomProjectArtwork({ type }: { type: PortfolioProject['customVisualType'] }) {
  if (type === 'mrbeast-thumbnail') {
    return <MrBeastThumbnailVisual compact />;
  }

  if (type === 'web-dev') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#08050d] p-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(168,85,247,0.3),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(249,115,22,0.24),transparent_55%)]" />
        <div className="relative z-10 w-full max-w-xs overflow-hidden rounded-xl border border-fuchsia-400/30 bg-[#12091c]/95 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
              <span className="h-2 w-2 rounded-full bg-purple-400" />
              <span className="h-2 w-2 rounded-full bg-orange-400" />
            </div>
            <span className="font-mono-tabular text-[9px] text-zinc-400">/harshit-editer</span>
          </div>
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/30 to-orange-500/30 border border-fuchsia-400/30 text-fuchsia-300">
                <Code2 className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="h-2 w-2/3 rounded bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400" />
                <div className="h-1.5 w-1/2 rounded bg-zinc-700" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-10 rounded bg-purple-500/20 border border-purple-400/25" />
              <div className="h-10 rounded bg-fuchsia-500/20 border border-fuchsia-400/25" />
              <div className="h-10 rounded bg-orange-500/20 border border-orange-400/25" />
            </div>
            <div className="flex items-center justify-between text-[9px] font-mono-tabular text-zinc-400 pt-0.5">
              <span>REACT · TAILWIND</span>
              <span className="text-fuchsia-300">RESPONSIVE</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'color-grade') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0610] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(168,85,247,0.32),transparent_60%),radial-gradient(circle_at_75%_70%,rgba(249,115,22,0.28),transparent_55%)]" />
        {/* Split Log vs Graded visual frame */}
        <div className="relative z-10 grid w-full max-w-sm grid-cols-2 overflow-hidden rounded-xl border border-white/15 shadow-2xl">
          <div className="bg-zinc-800/80 p-4 border-r border-white/20">
            <p className="font-mono-tabular text-[10px] text-zinc-400">LOG-C RAW</p>
            <div className="mt-3 space-y-2">
              <div className="h-14 rounded bg-gradient-to-br from-zinc-600/40 to-zinc-700/40" />
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-zinc-400" />
                <span className="h-1 flex-1 rounded bg-zinc-600" />
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#2b0f3f] to-[#34130a] p-4">
            <p className="font-mono-tabular text-[10px] text-fuchsia-300">REC.709 LUT</p>
            <div className="mt-3 space-y-2">
              <div className="h-14 rounded bg-gradient-to-br from-purple-500/50 via-pink-500/40 to-orange-500/50 ring-1 ring-white/15" />
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-fuchsia-400" />
                <span className="h-1 flex-1 rounded bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'kinetic-type') {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0a0610] p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(236,72,153,0.26),transparent_65%)]" />
        <div className="relative z-10 flex flex-col items-center text-center">
          <SlidersHorizontal className="mb-3 h-6 w-6 text-fuchsia-400" />
          <p className="font-display text-2xl font-bold tracking-tight text-white">
            FRAME <span className="text-orange-400">BY</span> FRAME
          </p>
          <p className="mt-1 font-mono-tabular text-[11px] text-zinc-400">
            9:16 KINETIC CAPTIONS · 60FPS
          </p>
          <div className="mt-4 flex items-center gap-1.5">
            {[28, 48, 34, 62, 42, 54, 30].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h * 0.45}px` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-purple-600 via-fuchsia-500 to-orange-400"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0a0610] p-6">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="relative z-10 w-full max-w-xs rounded-xl border border-fuchsia-400/25 bg-[#160b20]/90 p-4 shadow-xl">
        <div className="flex items-center justify-between text-[10px] font-mono-tabular text-fuchsia-300">
          <span>AE MOTION RIG</span>
          <span>24 SCENES</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fuchsia-600/20 border border-fuchsia-500/30 text-pink-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-3/4 rounded bg-gradient-to-r from-purple-400 via-fuchsia-500 to-orange-400" />
            <div className="h-1.5 w-1/2 rounded bg-zinc-700" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function WorkGallerySection({ onWatchProject }: WorkGallerySectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 left-1/3 h-[420px] w-[520px] rounded-full bg-purple-600/14 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 h-[360px] w-[420px] rounded-full bg-orange-500/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-fuchsia-400 uppercase">
              Selected Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              My Work &amp; Video Gallery
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0c0712] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[36px] ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento-inspired Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const isFeatured = project.featured && activeCategory === 'All';
            const hasImage = Boolean(project.thumbnailSrc) && !brokenImages[project.id];

            return (
              <motion.article
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-2xl ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Thumbnail / Preview Frame */}
                <div
                  onClick={() => onWatchProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onWatchProject(project);
                    }
                  }}
                  aria-label={`Preview ${project.title}`}
                  className={`relative w-full cursor-pointer overflow-hidden bg-[#0a0610] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fuchsia-400 ${
                    isFeatured ? 'h-64 sm:h-80 lg:h-[340px]' : 'h-56 sm:h-60'
                  }`}
                >
                  {project.videoSrc ? (
                    <video
                      src={project.videoSrc}
                      autoPlay={!shouldReduceMotion}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : hasImage ? (
                    <img
                      src={project.thumbnailSrc}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
                        project.aspect === '9:16'
                          ? 'object-cover object-top'
                          : 'object-cover object-center'
                      }`}
                    />
                  ) : project.customVisualType ? (
                    <CustomProjectArtwork type={project.customVisualType} />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#230e36] to-[#2c1209] p-6">
                      <Film className="h-10 w-10 text-fuchsia-400" />
                    </div>
                  )}

                  {/* Measured Contrast Scrim */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060409] via-black/28 to-transparent" />

                  {/* Play Preview Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-90 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:border-amber-300/85 group-hover:bg-gradient-to-br group-hover:from-purple-600/90 group-hover:via-fuchsia-500/90 group-hover:to-orange-500/90">
                      <Play className="ml-0.5 h-5 w-5 fill-white text-white" />
                    </div>
                  </div>

                  {/* Clean Top Overlay Telemetry (unboxed) */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-xs text-zinc-200">
                    <span className="font-medium drop-shadow-sm">{project.aspect}</span>
                    <span className="font-mono-tabular drop-shadow-sm">{project.duration}</span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Clean unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-medium text-fuchsia-400">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.client}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{project.year}</span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-zinc-400">{project.metrics}</span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onWatchProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[38px]"
                      >
                        <Play className="h-3.5 w-3.5 fill-white" />
                        Watch Preview
                      </button>

                      <button
                        type="button"
                        onClick={() => onWatchProject(project)}
                        aria-label={`Inspect project details for ${project.title}`}
                        className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] p-2 text-zinc-300 transition-colors hover:border-fuchsia-400/55 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[38px] min-w-[38px]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
