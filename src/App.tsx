/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CheckCircle2 } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { AboutEducationSection } from './components/AboutEducationSection';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { INITIAL_PROJECTS, PROFILE, ProjectItem } from './data/portfolio';
import { downloadResumePdf } from './utils/generateResumePdf';

const STORAGE_CUSTOM_PROJECTS = 'essakki_custom_projects_v1';
const STORAGE_PROJECT_LINKS = 'essakki_project_links_v1';
const STORAGE_GITHUB_URL = 'essakki_github_profile_v1';

interface LinkOverride {
  liveUrl: string;
  githubUrl: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [resumeToast, setResumeToast] = useState(false);

  const [customProjects, setCustomProjects] = useState<ProjectItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_PROJECTS);
      return raw ? (JSON.parse(raw) as ProjectItem[]) : [];
    } catch {
      return [];
    }
  });

  const [linkOverrides, setLinkOverrides] = useState<Record<string, LinkOverride>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROJECT_LINKS);
      return raw ? (JSON.parse(raw) as Record<string, LinkOverride>) : {};
    } catch {
      return {};
    }
  });

  const [githubProfileUrl, setGithubProfileUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_GITHUB_URL) || PROFILE.githubUrl;
    } catch {
      return PROFILE.githubUrl;
    }
  });

  const projects = useMemo(() => {
    return [...INITIAL_PROJECTS, ...customProjects].map((project) => {
      const override = linkOverrides[project.id];
      if (!override) return project;
      return {
        ...project,
        liveUrl: override.liveUrl || project.liveUrl,
        githubUrl: override.githubUrl || project.githubUrl,
      };
    });
  }, [customProjects, linkOverrides]);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'resume', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries.length > 0) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = () => {
    downloadResumePdf(projects);
    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 3000);
  };

  const handleAddProject = (project: ProjectItem) => {
    const updated = [...customProjects, project];
    setCustomProjects(updated);
    try {
      localStorage.setItem(STORAGE_CUSTOM_PROJECTS, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleUpdateProjectLinks = (id: string, liveUrl: string, githubUrl: string) => {
    const updated = {
      ...linkOverrides,
      [id]: { liveUrl, githubUrl },
    };
    setLinkOverrides(updated);
    try {
      localStorage.setItem(STORAGE_PROJECT_LINKS, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleRemoveCustomProject = (id: string) => {
    const updated = customProjects.filter((p) => p.id !== id);
    setCustomProjects(updated);
    try {
      localStorage.setItem(STORAGE_CUSTOM_PROJECTS, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveGithubProfileUrl = (url: string) => {
    setGithubProfileUrl(url);
    try {
      localStorage.setItem(STORAGE_GITHUB_URL, url);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100">
        <AmbientBackground />
        <Navbar activeSection={activeSection} />

        <main>
          <HeroSection onDownloadResume={handleDownloadResume} />
          <AboutEducationSection />
          <SkillsSection />
          <ProjectsSection
            projects={projects}
            onAddProject={handleAddProject}
            onUpdateProjectLinks={handleUpdateProjectLinks}
            onRemoveCustomProject={handleRemoveCustomProject}
          />
          <ResumeSection projects={projects} onDownloadResume={handleDownloadResume} />
          <ContactSection
            githubProfileUrl={githubProfileUrl}
            onSaveGithubProfileUrl={handleSaveGithubProfileUrl}
          />
        </main>

        <Footer githubProfileUrl={githubProfileUrl} />
        <BackToTop />

        {resumeToast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-400/40 bg-[#081326]/95 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Downloading M_Essakkiammal_Resume.pdf</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
