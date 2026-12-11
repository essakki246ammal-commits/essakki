import { Compass, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE } from '../data/portfolio';

export function AboutEducationSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* About Me Column */}
          <div className="glass-surface rounded-2xl p-7 sm:p-9 lg:col-span-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-blue-300">About Me</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Curious Mind in Code &amp; Design
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
              <p>
                I am <strong className="font-semibold text-white">{PROFILE.fullName}</strong>, a
                Computer Science and Engineering (CSE) student at{' '}
                <strong className="font-semibold text-white">
                  Dr. G.U. Pope College of Engineering
                </strong>{' '}
                (joining year 2025).
              </p>
              <p>
                My academic journey is driven by a strong interest in web development, emerging
                technology, and creative UI/UX design. I enjoy turning structured ideas into
                clean, responsive, and accessible web interfaces where thoughtful layout meets
                dependable code.
              </p>
              <p>
                Along with strengthening my core front-end craft in HTML, CSS, JavaScript, and
                UI/UX design, I am actively learning Python and Java to broaden my problem-solving
                and software engineering foundation.
              </p>
            </div>

            <div className="mt-7 border-t border-slate-800/80 pt-6">
              <p className="text-xs font-medium text-purple-300">Career Goal</p>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                {PROFILE.careerGoal}
              </p>
            </div>
          </div>

          {/* Education Column */}
          <div id="education" className="glass-surface rounded-2xl p-7 sm:p-9 lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-purple-300">Education</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Academic Background
                </h2>
              </div>
            </div>

            <div className="mt-7 space-y-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.institution}
                  className="rounded-xl border border-slate-800/90 bg-slate-950/45 p-6"
                >
                  <p className="font-mono text-xs tabular-nums text-blue-300">
                    Joining Year: {edu.joiningYear}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white [text-wrap:balance]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-200">{edu.degree}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{edu.focus}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
              <p>
                <span className="font-medium text-white">Department:</span> Computer Science and
                Engineering (CSE)
              </p>
              <p className="mt-1.5">
                <span className="font-medium text-white">Location &amp; Contact:</span>{' '}
                {PROFILE.email}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
