import { FormEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Mail,
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
  Send,
  Check,
  Copy,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/portfolioData';

interface ContactSectionProps {
  selectedService: string;
}

const EMAIL_ADDRESS = 'sd2008579@gmail.com';
const WHATSAPP_NUMBER = '917080455560';
const DIRECT_WHATSAPP_URL = 'https://wa.me/917080455560?text=Hello%2C%20I%20want%20to%20contact%20you';

export function ContactSection({ selectedService }: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICES_DATA[0].title);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (selectedService) {
      // Match either exact service title or closest category name
      const matched = SERVICES_DATA.find(
        (s) =>
          s.title.toLowerCase() === selectedService.toLowerCase() ||
          s.title.toLowerCase().includes(selectedService.toLowerCase())
      );
      if (matched) {
        setService(matched.title);
      }
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and project brief.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi Harshit Editer! I'm ${name || 'interested in a project'} and would like to discuss ${service}.${
      message ? ` Brief: ${message}` : ''
    }`
  );
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;
  const mailtoUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Project Inquiry: ${service}`
  )}&body=${encodeURIComponent(`Name: ${name}\nService: ${service}\n\n${message}`)}`;

  return (
    <section id="contact" className="relative py-20 sm:py-24 border-t border-white/[0.06]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 h-[380px] w-[480px] rounded-full bg-fuchsia-600/14 blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-fuchsia-400 uppercase">
                Let&apos;s Collaborate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Ready to turn your footage into a story?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Share your vision, timeline, or channel goals. Available for one-off flagship
                edits, ongoing YouTube retainers, and full visual branding packages.
              </p>

              {/* Direct Channel List */}
              <div className="mt-8 space-y-3">
                {/* Email Card */}
                <div className="glass-panel rounded-xl p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 border border-purple-400/35 text-purple-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">Email Address</p>
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="block truncate text-sm font-medium text-white hover:text-fuchsia-300 transition-colors"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white shrink-0 min-h-[38px]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Instagram & YouTube Links */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href="https://instagram.com/harshit_editer1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover rounded-xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-fuchsia-600/15 border border-pink-500/35 text-pink-400">
                        <Instagram className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500">Instagram</p>
                        <p className="truncate text-sm font-medium text-white">@harshit_editer1</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                  </a>

                  <a
                    href="https://www.youtube.com/@harshit-y4i8m"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover rounded-xl p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 border border-orange-400/35 text-orange-300">
                        <Youtube className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-500">YouTube</p>
                        <p className="truncate text-sm font-medium text-white">@harshit-y4i8m</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                  </a>
                </div>

                {/* Facebook Card */}
                <a
                  href="https://www.facebook.com/Graphic.des"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel glass-panel-hover rounded-xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-600/20 border border-purple-400/35 text-purple-300">
                      <Facebook className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">Facebook</p>
                      <p className="truncate text-sm font-medium text-white">Graphic.des</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" />
                </a>
              </div>
            </div>

            {/* Dedicated WhatsApp Contact Button */}
            <div className="mt-6">
              <a
                href={DIRECT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-all duration-150 hover:bg-emerald-500/25 hover:border-emerald-400/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 min-h-[46px]"
              >
                <MessageCircle className="h-5 w-5 text-emerald-400" />
                Send WhatsApp Message
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Project Brief Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/25 via-fuchsia-500/20 to-orange-500/25 border border-fuchsia-400/40 text-fuchsia-300">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Brief Prepared for Harshit Editer
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thanks, <span className="text-zinc-200 font-medium">{name}</span>. Your{' '}
                    <span className="text-fuchsia-300">{service}</span> inquiry is ready—send it
                    instantly via Email or WhatsApp to start right away.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-5 py-3 text-sm font-semibold text-white min-h-[44px]"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email App
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200 min-h-[44px]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs font-medium text-zinc-300 hover:text-white min-h-[44px]"
                    >
                      New Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Start a Project Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Typical response within 4–6 hours.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-200"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0610] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-fuchsia-400 focus:outline-none min-h-[44px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0610] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-fuchsia-400 focus:outline-none min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0610] px-4 py-3 text-sm text-white transition-colors focus:border-fuchsia-400 focus:outline-none min-h-[44px]"
                    >
                      {SERVICES_DATA.map((item) => (
                        <option key={item.id} value={item.title} className="bg-[#0d0814]">
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Project Details &amp; Footage Links
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your video style, target platform, duration, and deadline..."
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0a0610] px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors focus:border-fuchsia-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(236,72,153,0.75)] transition-all duration-150 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 min-h-[46px]"
                  >
                    <Send className="h-4 w-4" />
                    Send Project Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
