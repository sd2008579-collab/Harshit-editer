import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Play, Film } from 'lucide-react';
import { HERO_STUDIO_IMAGE, PROOF_METRICS, TYPING_ROLES } from '../data/portfolioData';

interface HeroSectionProps {
  onWatchShowreel: () => void;
  onExploreWork: () => void;
}

export function HeroSection({ onWatchShowreel, onExploreWork }: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(TYPING_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayedText(TYPING_ROLES[0]);
      return;
    }

    const currentRole = TYPING_ROLES[roleIndex];
    const typingSpeed = isDeleting ? 34 : 62;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          window.setTimeout(() => setIsDeleting(true), 1450);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
        }
      }
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, shouldReduceMotion]);

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
      {/* Ambient neon purple, hot magenta & fiery orange glow matching logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-[440px] w-[540px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[125px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 right-0 h-[440px] w-[480px] rounded-full bg-fuchsia-500/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[460px] -translate-x-1/2 rounded-full bg-orange-500/12 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial split with equal-height stretch */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-fuchsia-400 uppercase">
              Harshit Editer · Post-Production Studio
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-amber-400 bg-clip-text text-transparent">
                Harshit Editer
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-zinc-200 sm:text-xl">
              Video Editor, Creative Designer &amp; Web Developer
            </p>

            {/* Animated Typing Role Line */}
            <div className="mt-3 flex min-h-[2rem] items-center text-base font-medium text-orange-400 sm:text-lg">
              <span>{displayedText}</span>
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block h-5 w-[2px] bg-fuchsia-400 animate-pulse"
                />
              )}
            </div>

            <blockquote className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg max-w-xl">
              &ldquo;Turning Ideas Into Visual Stories.&rdquo; High-retention YouTube narratives,
              kinetic Reels &amp; Shorts, theatrical color grading, motion design, and modern
              responsive websites built for creators and brands.
            </blockquote>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onWatchShowreel}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_12px_36px_-10px_rgba(236,72,153,0.75)] transition-all duration-150 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[44px]"
              >
                <Play className="h-4 w-4 fill-white" />
                Watch Showreel
              </button>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-fuchsia-400/55 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[44px]"
              >
                Explore Portfolio
                <ArrowUpRight className="h-4 w-4 text-zinc-300" />
              </button>
            </div>
          </motion.div>

          {/* Right Visual Showreel Frame */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div
              onClick={onWatchShowreel}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onWatchShowreel();
                }
              }}
              aria-label="Open Featured Showreel Preview"
              className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-fuchsia-400/25 bg-[#0c0712] shadow-[0_24px_70px_-22px_rgba(236,72,153,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
            >
              <div className="relative h-72 w-full sm:h-96 lg:h-full lg:min-h-[420px] overflow-hidden">
                {!imageError ? (
                  <img
                    src={HERO_STUDIO_IMAGE}
                    alt="Harshit Editer color grading and cinema editing suite"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover saturate-[1.12] contrast-[1.06] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#230e36] via-[#0a060f] to-[#2c1209] p-8 text-center">
                    <Film className="h-12 w-12 text-fuchsia-400 mb-3" />
                    <p className="font-display text-lg font-semibold text-white">
                      Harshit Editer Studio Suite
                    </p>
                  </div>
                )}

                {/* Neon-sunset atmospheric color grade wash + contrast scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-purple-700/25 via-transparent to-orange-500/20 mix-blend-screen" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060409] via-black/30 to-transparent" />

                {/* Center Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:border-amber-300/85 group-hover:bg-gradient-to-br group-hover:from-purple-600/90 group-hover:via-fuchsia-500/90 group-hover:to-orange-500/90">
                    <Play className="ml-0.5 h-6 w-6 fill-white text-white" />
                  </div>
                </div>

                {/* Clean unboxed bottom caption overlay */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="text-xs text-zinc-400">Featured Showreel · 2026 Cut</p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      BMW X6 M60i · Cinematic Automotive Cut
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs text-amber-300 whitespace-nowrap shrink-0">
                    00:38 · 4K
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Proof Metrics Row below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-4 sm:gap-6">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="glass-panel rounded-xl px-4 py-4 sm:px-5">
              <p className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
