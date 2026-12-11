import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  githubProfileUrl: string;
}

export function Footer({ githubProfileUrl }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060c]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-white">{PROFILE.fullName}</p>
          <p className="mt-1 text-xs text-slate-400">
            {PROFILE.subtitle} · Dr. G.U. Pope College of Engineering
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
          <a href="#home" className="transition-colors hover:text-white">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#resume" className="transition-colors hover:text-white">
            Resume
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email M. Essakkiammal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          {githubProfileUrl && (
            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 transition-colors hover:border-purple-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-800/60 px-4 pt-6 text-xs text-slate-400 sm:px-6 lg:px-8">
        <p>&copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
