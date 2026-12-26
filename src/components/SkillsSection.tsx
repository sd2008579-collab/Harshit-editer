import { motion, useReducedMotion } from 'motion/react';
import {
  Scissors,
  Film,
  Sparkles,
  Smartphone,
  Image as ImageIcon,
  Layers,
  MousePointerClick,
  Palette,
  Code2,
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

const SKILL_ICON_MAP: Record<string, typeof Film> = {
  'video-editing': Scissors,
  'premiere-pro': Film,
  'after-effects': Sparkles,
  capcut: Smartphone,
  photoshop: ImageIcon,
  'motion-graphics': Layers,
  'thumbnail-designing': MousePointerClick,
  'color-grading': Palette,
  'web-development': Code2,
};

export function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[360px] w-[420px] -translate-y-1/2 rounded-full bg-purple-600/14 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-purple-400 uppercase">
              Toolkit &amp; Mastery
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Core Skills &amp; Software Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Industry-standard post-production tools paired with storytelling intuition, visual
            design, and color science.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS_DATA.map((skill, idx) => {
            const Icon = SKILL_ICON_MAP[skill.id] || Film;
            return (
              <motion.div
                key={skill.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-fuchsia-400/20 bg-purple-500/10 text-fuchsia-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tabular text-xs font-medium text-zinc-400">
                      {skill.proficiency}%
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-orange-400/90">{skill.category}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">{skill.summary}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/[0.06]">
                  <p className="text-[11px] text-zinc-500">{skill.focus}</p>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div
                      initial={shouldReduceMotion ? { scaleX: skill.proficiency / 100 } : { scaleX: 0 }}
                      whileInView={{ scaleX: skill.proficiency / 100 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.1 + idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-purple-500 via-fuchsia-500 to-orange-400"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
