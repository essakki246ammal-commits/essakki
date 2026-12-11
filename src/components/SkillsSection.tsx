import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS, SkillItem } from '../data/portfolio';

type FilterTab = 'All' | SkillItem['category'];

const FILTER_TABS: FilterTab[] = ['All', 'Web & Design', 'Currently Learning', 'Workflow'];

const ACCENT_GRADIENTS: Record<SkillItem['accent'], string> = {
  blue: 'from-blue-500 via-sky-400 to-indigo-500',
  purple: 'from-purple-500 via-violet-400 to-blue-500',
  indigo: 'from-indigo-500 via-blue-400 to-purple-500',
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filteredSkills =
    activeFilter === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-blue-300">Technical Toolkit</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Skills &amp; Learning Focus
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Core web technologies, interface design principles, version control workflow, and
              programming languages I am actively building proficiency in.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800/80 bg-slate-900/70 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 ${
                    isSelected
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, idx) => (
            <motion.article
              key={skill.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-medium text-blue-300 whitespace-nowrap shrink-0">
                    {skill.stage}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {skill.description}
                </p>
              </div>

              {/* Animated Progress Indicator without invented percentage numbers */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{skill.category}</span>
                  <span>Active Practice</span>
                </div>
                <div
                  aria-label={`${skill.name} — ${skill.stage}`}
                  className="relative mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800/90"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.75, delay: 0.1 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r ${ACCENT_GRADIENTS[skill.accent]} opacity-85`}
                  >
                    <span
                      aria-hidden="true"
                      className="animate-progress-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
