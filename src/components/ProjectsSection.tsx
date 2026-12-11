import {
  Check,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Plus,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import { ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onAddProject: (project: ProjectItem) => void;
  onUpdateProjectLinks: (id: string, liveUrl: string, githubUrl: string) => void;
  onRemoveCustomProject: (id: string) => void;
}

const TASTEHUB_PREVIEW_MENU = {
  Starters: [
    { name: 'Herb Roasted Tomato Bisque', detail: 'Artisan sourdough crostini · basil oil', price: '$9' },
    { name: 'Charred Garlic Bruschetta', detail: 'Heirloom tomatoes · aged balsamic glaze', price: '$11' },
  ],
  Mains: [
    { name: 'Pan-Seared Herb Chicken', detail: 'Truffle potato purée · seasonal greens', price: '$24' },
    { name: 'Wild Mushroom Risotto', detail: 'Arborio rice · roasted thyme · parmesan crisp', price: '$21' },
  ],
  Desserts: [
    { name: 'Dark Chocolate Espresso Tart', detail: 'Sea salt caramel · toasted hazelnuts', price: '$12' },
    { name: 'Vanilla Bean Panna Cotta', detail: 'Berry compote · mint leaf', price: '$10' },
  ],
};

export function ProjectsSection({
  projects,
  onAddProject,
  onUpdateProjectLinks,
  onRemoveCustomProject,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [menuTab, setMenuTab] = useState<keyof typeof TASTEHUB_PREVIEW_MENU>('Mains');
  const [linkModalProject, setLinkModalProject] = useState<ProjectItem | null>(null);
  const [draftLiveUrl, setDraftLiveUrl] = useState('');
  const [draftGithubUrl, setDraftGithubUrl] = useState('');
  const [linkSavedMsg, setLinkSavedMsg] = useState(false);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [description, setDescription] = useState('');
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
        setLinkModalProject(null);
        setAddModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openLinkEditor = (project: ProjectItem) => {
    setLinkModalProject(project);
    setDraftLiveUrl(project.liveUrl);
    setDraftGithubUrl(project.githubUrl);
    setLinkSavedMsg(false);
  };

  const handleSaveLinks = (e: FormEvent) => {
    e.preventDefault();
    if (!linkModalProject) return;
    onUpdateProjectLinks(linkModalProject.id, draftLiveUrl.trim(), draftGithubUrl.trim());
    setLinkSavedMsg(true);
    setTimeout(() => {
      setLinkModalProject(null);
      setLinkSavedMsg(false);
    }, 600);
  };

  const handleCreateProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !techInput.trim()) {
      setFormError('Please provide a project title, description, and at least one technology.');
      return;
    }

    const parsedTech = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const parsedHighlights = highlightsInput
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Web Development Project',
      description: description.trim(),
      highlights:
        parsedHighlights.length > 0
          ? parsedHighlights
          : ['Designed and built with clean, responsive front-end architecture'],
      technologies: parsedTech,
      liveUrl: liveUrl.trim(),
      githubUrl: githubUrl.trim(),
      isCustom: true,
    };

    onAddProject(newProject);
    setTitle('');
    setSubtitle('');
    setDescription('');
    setTechInput('');
    setHighlightsInput('');
    setLiveUrl('');
    setGithubUrl('');
    setFormError('');
    setAddModalOpen(false);
  };

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-purple-300">Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-300">
              Practical web projects built with attention to responsive layout, clean code, and
              thoughtful user experience. Easily extendable as new builds ship.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAddModalOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-blue-400/35 bg-blue-500/10 px-4 py-2.5 text-sm font-medium text-blue-200 transition-colors duration-200 hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Project</span>
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {projects.map((project, idx) => {
            const isPrimary = idx === 0 && projects.length === 1;
            const colSpanClass = isPrimary
              ? 'lg:col-span-12'
              : project.isFeatured
                ? 'lg:col-span-7'
                : 'lg:col-span-5';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`glass-surface glass-surface-hover overflow-hidden rounded-2xl ${colSpanClass}`}
              >
                <div
                  className={
                    isPrimary
                      ? 'grid grid-cols-1 items-stretch lg:grid-cols-12'
                      : 'flex h-full flex-col'
                  }
                >
                  {/* Project Media Preview */}
                  <div
                    className={
                      isPrimary
                        ? 'relative min-h-[260px] bg-gradient-to-br from-[#0b132b] via-[#141b3a] to-[#231442] lg:col-span-6'
                        : 'relative h-56 bg-gradient-to-br from-[#0b132b] via-[#141b3a] to-[#231442]'
                    }
                  >
                    {project.image && !failedImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover lg:h-full"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                          <Code2 className="h-7 w-7" aria-hidden="true" />
                        </div>
                        <p className="font-display text-lg font-semibold text-white">
                          {project.title}
                        </p>
                        <p className="text-xs text-slate-300">{project.subtitle}</p>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070e]/70 via-transparent to-transparent"
                    />
                  </div>

                  {/* Project Content */}
                  <div
                    className={
                      isPrimary
                        ? 'flex flex-col justify-between p-7 sm:p-9 lg:col-span-6'
                        : 'flex flex-1 flex-col justify-between p-6 sm:p-7'
                    }
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <p className="text-xs font-medium text-blue-300">{project.subtitle}</p>
                        {project.isCustom && (
                          <button
                            type="button"
                            onClick={() => onRemoveCustomProject(project.id)}
                            aria-label={`Remove ${project.title}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm text-slate-300">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Clean unboxed technology list */}
                      <div className="mt-5 border-t border-slate-800/80 pt-4">
                        <p className="text-xs font-medium text-slate-400">
                          Technologies Used
                        </p>
                        <p className="mt-1.5 font-mono text-xs text-slate-200">
                          {project.technologies.join(' · ')}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                        >
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          <span>Live Demo</span>
                        </button>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-blue-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openLinkEditor(project)}
                          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-blue-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>GitHub</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Live Preview Lightbox Modal (used when external Live URL is not yet attached) */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="glass-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-300">Interactive Showcase Preview</p>
                <h3 id="preview-modal-title" className="mt-1 font-display text-2xl font-bold text-white">
                  {previewProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {previewProject.id === 'tastehub-restaurant' ? (
              <div className="mt-6 space-y-6">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#080d1c]">
                  <div className="flex items-center justify-between border-b border-slate-800/90 px-5 py-3">
                    <div className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                      <UtensilsCrossed className="h-4 w-4 text-amber-300" aria-hidden="true" />
                      <span>TasteHub</span>
                    </div>
                    <p className="text-xs text-slate-400">Home · Menu · Reservations</p>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h4 className="font-display text-lg font-semibold text-white">
                          Curated Menu Preview
                        </h4>
                        <p className="mt-1 text-xs text-slate-400">
                          Interactive menu layout demonstration for TasteHub Restaurant Website
                        </p>
                      </div>
                      <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 p-1">
                        {(Object.keys(TASTEHUB_PREVIEW_MENU) as Array<keyof typeof TASTEHUB_PREVIEW_MENU>).map(
                          (tab) => (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setMenuTab(tab)}
                              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                                menuTab === tab
                                  ? 'bg-blue-600 text-white'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              {tab}
                            </button>
                          ),
                        )}
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {TASTEHUB_PREVIEW_MENU[menuTab].map((dish) => (
                        <div
                          key={dish.name}
                          className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-4"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <p className="font-medium text-white">{dish.name}</p>
                            <span className="font-mono text-xs tabular-nums text-blue-300">
                              {dish.price}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-400">{dish.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
                  <p className="text-xs text-slate-300">
                    Have a deployed live URL for this project? Attach it now or configure it in{' '}
                    <code className="font-mono text-blue-300">src/data/portfolio.ts</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const target = previewProject;
                      setPreviewProject(null);
                      openLinkEditor(target);
                    }}
                    className="rounded-lg border border-blue-400/40 bg-blue-500/10 px-3.5 py-2 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/20 whitespace-nowrap shrink-0"
                  >
                    Attach Project Links
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">{previewProject.description}</p>
                <p className="font-mono text-xs text-blue-300">
                  {previewProject.technologies.join(' · ')}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const target = previewProject;
                      setPreviewProject(null);
                      openLinkEditor(target);
                    }}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
                  >
                    Attach Live URL
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Attach GitHub / Live URL Modal */}
      {linkModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="link-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLinkModalProject(null)}
        >
          <div
            className="glass-surface w-full max-w-lg rounded-2xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <FolderGit2 className="h-5 w-5 text-blue-300" aria-hidden="true" />
                <h3 id="link-modal-title" className="font-display text-xl font-bold text-white">
                  Configure Project Links
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLinkModalProject(null)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-300">
              No external URL has been linked for{' '}
              <strong className="text-white">{linkModalProject.title}</strong> yet. Paste your
              real GitHub repository or live demo link below to save it in this browser, or add
              it permanently in <code className="font-mono text-xs text-blue-300">src/data/portfolio.ts</code>.
            </p>

            <form onSubmit={handleSaveLinks} className="mt-5 space-y-4">
              <div>
                <label htmlFor="live-url-input" className="block text-xs font-medium text-slate-300">
                  Live Demo URL (optional)
                </label>
                <input
                  id="live-url-input"
                  type="url"
                  value={draftLiveUrl}
                  onChange={(e) => setDraftLiveUrl(e.target.value)}
                  placeholder="https://your-live-demo-url.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="github-url-input" className="block text-xs font-medium text-slate-300">
                  GitHub Repository URL (optional)
                </label>
                <input
                  id="github-url-input"
                  type="url"
                  value={draftGithubUrl}
                  onChange={(e) => setDraftGithubUrl(e.target.value)}
                  placeholder="https://github.com/username/tastehub-restaurant"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setLinkModalProject(null)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white hover:from-blue-500 hover:to-purple-500"
                >
                  {linkSavedMsg ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <span>Save Links</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Project Modal */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="glass-surface max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl p-6 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-medium text-blue-300">Expand Portfolio</p>
                <h3 id="add-project-modal-title" className="mt-1 font-display text-xl font-bold text-white">
                  Add New Project
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="mt-5 space-y-4">
              {formError && (
                <p role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
                  {formError}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="proj-title" className="block text-xs font-medium text-slate-300">
                    Project Title *
                  </label>
                  <input
                    id="proj-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Weather Dashboard"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="proj-subtitle" className="block text-xs font-medium text-slate-300">
                    Category / Subtitle
                  </label>
                  <input
                    id="proj-subtitle"
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g., Front-End Web Application"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proj-desc" className="block text-xs font-medium text-slate-300">
                  Description *
                </label>
                <textarea
                  id="proj-desc"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what the project solves and how it was built..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-tech" className="block text-xs font-medium text-slate-300">
                  Technologies Used (comma-separated) *
                </label>
                <input
                  id="proj-tech"
                  type="text"
                  required
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="HTML, CSS, JavaScript"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-highlights" className="block text-xs font-medium text-slate-300">
                  Key Highlights (one per line, optional)
                </label>
                <textarea
                  id="proj-highlights"
                  rows={2}
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                  placeholder="Responsive layout&#10;Accessible form validation"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="proj-live" className="block text-xs font-medium text-slate-300">
                    Live Demo URL (optional)
                  </label>
                  <input
                    id="proj-live"
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="proj-github" className="block text-xs font-medium text-slate-300">
                    GitHub URL (optional)
                  </label>
                  <input
                    id="proj-github"
                    type="url"
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/..."
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2 text-sm font-medium text-white hover:from-blue-500 hover:to-purple-500"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
