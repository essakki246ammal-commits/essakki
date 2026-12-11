import { ArrowRight, Download, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-blue-300">
              {PROFILE.fullName} <span aria-hidden="true">·</span> {PROFILE.role}
            </p>

            <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                {PROFILE.shortName}
              </span>
            </h1>

            <p className="mt-4 text-lg font-medium text-slate-200 sm:text-xl">
              {PROFILE.subtitle}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all duration-200 hover:scale-[1.01] hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:border-blue-400/50 hover:bg-slate-800/80 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Download className="h-4 w-4 text-blue-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Profile Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-surface relative h-full min-h-[360px] overflow-hidden rounded-2xl p-3 sm:min-h-[420px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-[#0a1330] to-purple-950/60">
                {!imageFailed ? (
                  <img
                    src={PROFILE.portraitImage}
                    alt={`${PROFILE.fullName}, ${PROFILE.role}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                      <User className="h-10 w-10" aria-hidden="true" />
                    </div>
                    <p className="font-display text-xl font-semibold text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="text-sm text-slate-300">{PROFILE.subtitle}</p>
                  </div>
                )}

                {/* Subtle bottom scrim with clean caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070e]/95 via-[#05070e]/55 to-transparent p-5 pt-16">
                  <p className="font-display text-base font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    B.E. Computer Science &amp; Engineering <span aria-hidden="true">·</span>{' '}
                    Class of 2025 Intake
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Grounded Academic & Focus Strip below Hero Split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-3 sm:gap-6"
        >
          <div className="glass-surface rounded-xl p-5">
            <p className="text-xs font-medium text-blue-300">Institution</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              Dr. G.U. Pope College of Engineering
            </p>
          </div>
          <div className="glass-surface rounded-xl p-5">
            <p className="text-xs font-medium text-purple-300">Academic Program</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              B.E. Computer Science &amp; Engineering · 2025
            </p>
          </div>
          <div className="glass-surface rounded-xl p-5">
            <p className="text-xs font-medium text-indigo-300">Career Goal</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              {PROFILE.careerGoal}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
