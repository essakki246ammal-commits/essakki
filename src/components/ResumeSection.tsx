import { Download, FileText, Printer } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION, PROFILE, ProjectItem, SKILLS } from '../data/portfolio';

interface ResumeSectionProps {
  projects: ProjectItem[];
  onDownloadResume: () => void;
}

export function ResumeSection({ projects, onDownloadResume }: ResumeSectionProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-blue-300">Curriculum Vitae</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Resume Preview
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              A concise overview of my education, technical skills, and featured web project.
              Download a PDF copy or print directly from your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-blue-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Printer className="h-4 w-4 text-slate-300" aria-hidden="true" />
              <span>Print Resume</span>
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Clean Resume Document Preview */}
        <motion.div
          id="printable-resume"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface mt-10 rounded-2xl p-6 sm:p-10 lg:p-12"
        >
          {/* Document Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/90 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Resume Summary</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                {PROFILE.fullName}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-200">{PROFILE.subtitle}</p>
            </div>

            <div className="space-y-1 text-sm text-slate-300 sm:text-right">
              <p>
                <span className="text-slate-400">Email:</span> {PROFILE.email}
              </p>
              <p className="tabular-nums">
                <span className="text-slate-400">Phone:</span> {PROFILE.phone}
              </p>
              <p>
                <span className="text-slate-400">LinkedIn:</span> {PROFILE.linkedinLabel}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Objective & Education */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <h4 className="font-display text-sm font-semibold tracking-wide text-blue-300">
                  Career Goal
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {PROFILE.careerGoal} Seeking to apply strong fundamentals in HTML, CSS,
                  JavaScript, and UI/UX design while continuously growing in Python, Java, and
                  modern web development practices.
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-6">
                <h4 className="font-display text-sm font-semibold tracking-wide text-blue-300">
                  Education
                </h4>
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="mt-3 space-y-1">
                    <p className="font-display text-base font-semibold text-white">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-slate-200">{edu.degree}</p>
                    <p className="font-mono text-xs tabular-nums text-slate-400">
                      Joining Year: {edu.joiningYear}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-800/80 pt-6">
                <h4 className="font-display text-sm font-semibold tracking-wide text-blue-300">
                  Technical Skills
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-200 sm:grid-cols-2 lg:grid-cols-1">
                  {SKILLS.map((skill) => (
                    <li key={skill.id} className="flex items-center justify-between gap-2">
                      <span>{skill.name}</span>
                      <span className="text-xs text-slate-400">{skill.stage}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Projects */}
            <div className="border-t border-slate-800/80 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:border-slate-800/80 lg:pt-0 lg:pl-8">
              <h4 className="font-display text-sm font-semibold tracking-wide text-purple-300">
                Projects
              </h4>

              <div className="mt-4 space-y-6">
                {projects.map((project) => (
                  <div key={project.id} className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="font-display text-lg font-semibold text-white">
                        {project.title}
                      </h5>
                      <span className="text-xs text-slate-400">{project.subtitle}</span>
                    </div>

                    <p className="font-mono text-xs text-blue-300">
                      {project.technologies.join(' · ')}
                    </p>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 text-sm text-slate-300">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
