import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, Play, Pause, Eye, ArrowRight, CheckCircle2, Film } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { MrBeastThumbnailVisual } from './MrBeastThumbnailVisual';

interface VideoLightboxModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestSimilar: (serviceCategory: string) => void;
}

export function VideoLightboxModal({
  project,
  onClose,
  onRequestSimilar,
}: VideoLightboxModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(18);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [rawGradeView, setRawGradeView] = useState(false);

  // Reset modal playback state whenever project changes
  useEffect(() => {
    if (project) {
      setIsPlaying(true);
      setProgress(12);
      setActiveSceneIdx(0);
      setRawGradeView(false);
    }
  }, [project]);

  // Close on Escape key
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  // Animated playback scrubber when playing
  useEffect(() => {
    if (!project || !isPlaying || shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev >= 100 ? 0 : prev + 0.65;
        const sceneCount = project.previewScenes.length;
        const computedIdx = Math.min(sceneCount - 1, Math.floor((next / 100) * sceneCount));
        setActiveSceneIdx(computedIdx);
        return next;
      });
    }, 80);
    return () => window.clearInterval(interval);
  }, [project, isPlaying, shouldReduceMotion]);

  const handleSceneSelect = (idx: number) => {
    if (!project) return;
    setActiveSceneIdx(idx);
    const pct = Math.round(((idx + 0.15) / project.previewScenes.length) * 100);
    setProgress(pct);
  };

  // Compute simulated SMPTE timecode from progress
  const totalSeconds = 108;
  const currentSec = Math.floor((progress / 100) * totalSeconds);
  const mins = String(Math.floor(currentSec / 60)).padStart(2, '0');
  const secs = String(currentSec % 60).padStart(2, '0');
  const frames = String(Math.floor((progress * 2.4) % 24)).padStart(2, '0');
  const liveTimecode = `00:${mins}:${secs}:${frames}`;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-fuchsia-400/20 shadow-[0_32px_90px_-20px_rgba(168,85,247,0.4)]"
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-medium text-fuchsia-400">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.client}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{project.aspect}</span>
                </div>
                <h3
                  id="lightbox-project-title"
                  className="mt-1 truncate font-display text-lg font-bold text-white sm:text-xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Interactive Video Showreel Preview Player */}
            <div className="bg-[#08050d] p-4 sm:p-6">
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-black">
                <div className="relative aspect-video w-full overflow-hidden">
                  {project.videoSrc ? (
                    <>
                      <video
                        key={project.videoSrc}
                        src={project.videoSrc}
                        controls
                        autoPlay
                        playsInline
                        style={{
                          filter: rawGradeView
                            ? 'saturate(0.42) contrast(0.78) brightness(1.06)'
                            : 'none',
                        }}
                        className="h-full w-full bg-black object-contain"
                      />
                      <div className="pointer-events-none absolute top-3 right-3 flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => setRawGradeView((prev) => !prev)}
                          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-colors hover:border-fuchsia-400/65 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                        >
                          <Eye className="h-3.5 w-3.5 text-fuchsia-400" />
                          {rawGradeView ? 'Viewing Raw Log' : 'Color Grade: On'}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {project.thumbnailSrc ? (
                        <img
                          src={project.thumbnailSrc}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          style={{
                            filter: rawGradeView
                              ? 'saturate(0.42) contrast(0.78) brightness(1.06)'
                              : 'saturate(1.12) contrast(1.05)',
                            transform:
                              isPlaying && !shouldReduceMotion
                                ? `scale(${1.02 + (progress % 25) * 0.002})`
                                : 'scale(1)',
                          }}
                          className="h-full w-full object-cover transition-all duration-300"
                        />
                      ) : project.customVisualType === 'mrbeast-thumbnail' ? (
                        <MrBeastThumbnailVisual rawMode={rawGradeView} />
                      ) : (
                        <div
                          style={{
                            filter: rawGradeView ? 'saturate(0.38) contrast(0.8)' : 'none',
                          }}
                          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#230e36] via-[#0a060f] to-[#2c1209] p-8 text-center"
                        >
                          <Film className="h-12 w-12 text-fuchsia-400 mb-3" />
                          <p className="font-display text-2xl font-bold text-white">{project.title}</p>
                          <p className="mt-2 font-mono-tabular text-xs text-orange-400">
                            {project.previewScenes[activeSceneIdx]?.label}
                          </p>
                        </div>
                      )}

                      {/* Scrim & Live Cinema Scene Marker Overlay */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-3">
                        <span className="font-mono-tabular text-xs text-zinc-200 bg-black/55 px-2.5 py-1 rounded-md backdrop-blur-sm border border-white/10">
                          {liveTimecode} · {project.previewScenes[activeSceneIdx]?.label}
                        </span>

                        <button
                          type="button"
                          onClick={() => setRawGradeView((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 text-xs font-medium text-zinc-100 backdrop-blur-sm transition-colors hover:border-fuchsia-400/65 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                        >
                          <Eye className="h-3.5 w-3.5 text-fuchsia-400" />
                          {rawGradeView ? 'Viewing Raw Log' : 'Color Grade: On'}
                        </button>
                      </div>

                      {/* Center Play/Pause Overlay Button */}
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                        className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-transform duration-150 hover:scale-105 hover:bg-gradient-to-br hover:from-purple-600/90 hover:via-fuchsia-500/90 hover:to-orange-500/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
                      >
                        {isPlaying ? (
                          <Pause className="h-6 w-6 fill-white" />
                        ) : (
                          <Play className="ml-0.5 h-6 w-6 fill-white" />
                        )}
                      </button>

                      {/* Bottom Timeline Scrubber */}
                      <div className="absolute inset-x-0 bottom-0 px-4 pb-3 pt-6">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setIsPlaying((prev) => !prev)}
                            className="text-xs font-medium text-white hover:text-fuchsia-300 whitespace-nowrap"
                          >
                            {isPlaying ? 'Pause' : 'Play'}
                          </button>

                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={progress}
                            aria-label="Preview timeline scrubber"
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setProgress(val);
                              const idx = Math.min(
                                project.previewScenes.length - 1,
                                Math.floor((val / 100) * project.previewScenes.length)
                              );
                              setActiveSceneIdx(idx);
                            }}
                            className="h-1.5 flex-1 cursor-pointer accent-fuchsia-500"
                          />

                          <span className="font-mono-tabular text-xs text-zinc-300 whitespace-nowrap">
                            {project.duration}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Scene Jump Bar */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {project.previewScenes.map((scene, idx) => {
                  const isCurrent = idx === activeSceneIdx;
                  return (
                    <button
                      key={scene.label}
                      type="button"
                      onClick={() => handleSceneSelect(idx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                        isCurrent
                          ? 'border-fuchsia-500/65 bg-fuchsia-500/15 text-white'
                          : 'border-white/[0.07] bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-tabular">
                        <span className={isCurrent ? 'text-amber-300' : 'text-zinc-500'}>
                          {scene.timecode}
                        </span>
                        <span>{scene.gradeNote}</span>
                      </div>
                      <p className="mt-1 truncate text-xs font-medium">{scene.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Project Details & Outcome */}
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-display text-sm font-semibold text-zinc-200">
                    Project Breakdown
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-fuchsia-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 lg:col-span-5">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs text-zinc-500">Tools &amp; Pipeline</p>
                      <p className="mt-0.5 text-sm font-medium text-zinc-200">{project.tools}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Impact &amp; Results</p>
                      <p className="mt-0.5 text-sm font-semibold text-orange-300">
                        {project.metrics}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const cat = project.category;
                        onClose();
                        onRequestSimilar(cat);
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-4 py-3 text-xs font-semibold text-white whitespace-nowrap transition-all hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 min-h-[42px]"
                    >
                      Book Similar Edit
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
