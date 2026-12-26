import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-[400px] w-[440px] rounded-full bg-fuchsia-600/14 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-fuchsia-400 uppercase">
              What I Deliver
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Creative Services Built for Growth
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Tailored post-production workflows for creators, coaches, and brands seeking consistent
            quality and fast delivery.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
                  <span className="font-mono-tabular font-semibold text-fuchsia-400">
                    {service.number}
                  </span>
                  <span className="font-mono-tabular text-zinc-400">
                    Turnaround · {service.turnaround}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-col gap-4">
                <p className="text-xs text-zinc-500">{service.deliverables}</p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-pink-300 transition-colors hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 rounded-sm py-1"
                >
                  Request This Service
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
