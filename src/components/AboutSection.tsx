import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, Layers, Sparkles } from 'lucide-react';

const EDITORIAL_PILLARS = [
  {
    icon: Clapperboard,
    title: 'Story-First Pacing',
    detail:
      'Every frame earns its place. Whether cutting a 15-minute documentary or a 30-second Reel, rhythm guides viewer retention.',
  },
  {
    icon: Layers,
    title: 'Visual Craft & Motion',
    detail:
      'Clean typography, custom After Effects transitions, and high-CTR Photoshop key art designed to elevate brand authority.',
  },
  {
    icon: Sparkles,
    title: 'Theatrical Look & Sound',
    detail:
      'Cohesive color grading paired with multi-layered foley and risers so visuals hit with genuine cinematic weight.',
  },
];

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-24">
      {/* Subtle marquee ribbon divider */}
      <div className="mb-16 overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-3">
        <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase whitespace-nowrap">
          <span>Video Editing</span>
          <span aria-hidden="true">·</span>
          <span>Motion Graphics</span>
          <span aria-hidden="true">·</span>
          <span>Color Grading</span>
          <span aria-hidden="true">·</span>
          <span>YouTube Storytelling</span>
          <span aria-hidden="true">·</span>
          <span>Instagram Reels</span>
          <span aria-hidden="true">·</span>
          <span>Thumbnail Design</span>
          <span aria-hidden="true">·</span>
          <span>Web Development</span>
          <span aria-hidden="true">·</span>
          <span>Video Editing</span>
          <span aria-hidden="true">·</span>
          <span>Motion Graphics</span>
          <span aria-hidden="true">·</span>
          <span>Color Grading</span>
          <span aria-hidden="true">·</span>
          <span>YouTube Storytelling</span>
          <span aria-hidden="true">·</span>
          <span>Instagram Reels</span>
          <span aria-hidden="true">·</span>
          <span>Thumbnail Design</span>
          <span aria-hidden="true">·</span>
          <span>Web Development</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-fuchsia-400 uppercase">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Crafting visuals that hold attention from the very first frame.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              I&apos;m <strong className="font-semibold text-zinc-100">Harshit Editer</strong>, a
              creative video editor, visual designer, and web developer passionate about narrative
              pacing, kinetic motion design, and clean modern websites.
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              From fast-paced social Reels and high-retention YouTube episodes to mood-driven
              cinematic films, scroll-stopping thumbnails, and responsive portfolio websites, I
              bridge Premiere Pro, After Effects, Photoshop, and modern web tech.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1"
          >
            {EDITORIAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col sm:flex-col lg:flex-row lg:items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/25 via-fuchsia-500/20 to-orange-500/25 border border-fuchsia-400/25 text-pink-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
