import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  FolderGit2,
  Briefcase,
  Cpu,
  GraduationCap,
  Mail,
  Bot,
  ExternalLink,
} from 'lucide-react';
import { KNOWLEDGE_BASE } from '../../data/knowledge.js';

export default function CommandPalette({ isOpen, onClose, onOpenAI }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Search items database from Knowledge Base
  const allItems = [
    // Navigation / Sections
    { id: 'sec-about', title: 'About Abdul Rafay', category: 'Section', action: () => scrollToSection('about'), icon: UserIcon },
    { id: 'sec-exp', title: 'Work Experience & Internships', category: 'Section', action: () => scrollToSection('experience'), icon: Briefcase },
    { id: 'sec-proj', title: 'Key Systems & Projects', category: 'Section', action: () => scrollToSection('projects'), icon: FolderGit2 },
    { id: 'sec-skills', title: 'Technical Skills & Stack', category: 'Section', action: () => scrollToSection('skills'), icon: Cpu },
    { id: 'sec-edu', title: 'Education & Academics (NUML)', category: 'Section', action: () => scrollToSection('education'), icon: GraduationCap },
    { id: 'sec-contact', title: 'Contact & Hire Rafay', category: 'Section', action: () => scrollToSection('contact'), icon: Mail },

    // Projects
    {
      id: 'proj-parking',
      title: 'AI Smart Parking System',
      subtitle: 'Python, Computer Vision, OpenCV, Flask API, Deep Learning',
      category: 'Project',
      action: () => scrollToSection('projects'),
      icon: FolderGit2,
      keywords: 'python vision opencv ai plate detection parking flask',
    },
    {
      id: 'proj-courier',
      title: 'B2B Courier Dispatch & Fleet',
      subtitle: 'Java OOP, MySQL, SQLite, Fleet Routing, COD Auditing',
      category: 'Project',
      action: () => scrollToSection('projects'),
      icon: FolderGit2,
      keywords: 'java backend courier fleet logistics oop mysql maven',
    },
    {
      id: 'proj-auth',
      title: 'SaaS Authentication Module',
      subtitle: 'React, JWT, OTP Verification, Protected Routing, Vercel',
      category: 'Project',
      action: () => scrollToSection('projects'),
      icon: FolderGit2,
      keywords: 'react saas auth login otp jwt frontend vercel',
    },
    {
      id: 'proj-hr',
      title: 'RTech HR Analytics Dashboard',
      subtitle: 'React, Data Visuals, State Management, Vercel',
      category: 'Project',
      action: () => scrollToSection('projects'),
      icon: FolderGit2,
      keywords: 'react hr dashboard analytics metrics vercel',
    },
    {
      id: 'proj-store',
      title: 'RTech Store Image Archive',
      subtitle: 'React, Responsive CSS Grid, Category Filtering',
      category: 'Project',
      action: () => scrollToSection('projects'),
      icon: FolderGit2,
      keywords: 'react store gallery ecommerce image frontend',
    },

    // Internships
    {
      id: 'exp-flyrank',
      title: 'FlyRank AI Internship',
      subtitle: 'Backend AI Engineering Intern (Aug 2026 – Present)',
      category: 'Experience',
      action: () => scrollToSection('experience'),
      icon: Briefcase,
      keywords: 'flyrank backend ai python automation api intern',
    },
    {
      id: 'exp-interngrow',
      title: 'InternGrow Internship',
      subtitle: 'Frontend Developer Intern (Aug–Oct 2026)',
      category: 'Experience',
      action: () => scrollToSection('experience'),
      icon: Briefcase,
      keywords: 'interngrow frontend react saas hr auth intern',
    },

    // Skills
    {
      id: 'skill-java',
      title: 'Java (OOP & SOLID Architecture)',
      subtitle: 'Enterprise classes, design patterns, clean code',
      category: 'Skill',
      action: () => scrollToSection('skills'),
      icon: Cpu,
      keywords: 'java oop solid backend pattern',
    },
    {
      id: 'skill-python',
      title: 'Python Automation & Vision',
      subtitle: 'OpenCV image processing, automation scripts, Flask APIs',
      category: 'Skill',
      action: () => scrollToSection('skills'),
      icon: Cpu,
      keywords: 'python vision opencv automation scripting',
    },
    {
      id: 'skill-react',
      title: 'React 19 & Modern Web',
      subtitle: 'Hooks, responsive Tailwind UI, client routing',
      category: 'Skill',
      action: () => scrollToSection('skills'),
      icon: Cpu,
      keywords: 'react javascript frontend tailwind ui web',
    },
    {
      id: 'skill-sql',
      title: 'Relational SQL (MySQL & SQLite)',
      subtitle: 'Normalization, queries, indexing, transactions',
      category: 'Skill',
      action: () => scrollToSection('skills'),
      icon: Cpu,
      keywords: 'sql mysql sqlite database queries',
    },
  ];

  function UserIcon(props) {
    return <Cpu {...props} />;
  }

  const scrollToSection = (id) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      // Temporary visual glow highlight
      el.classList.add('ring-2', 'ring-violet-500/50');
      setTimeout(() => el.classList.remove('ring-2', 'ring-violet-500/50'), 2000);
    }
  };

  const filtered = query.trim()
    ? allItems.filter((item) => {
        const text = `${item.title} ${item.subtitle || ''} ${item.keywords || ''} ${item.category}`.toLowerCase();
        return query
          .toLowerCase()
          .split(' ')
          .every((word) => text.includes(word));
      })
    : allItems.slice(0, 8);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      e.preventDefault();
      filtered[selectedIndex].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-md animate-fade-up"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#0a0a0f] border border-violet-500/40 shadow-2xl overflow-hidden flex flex-col text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="p-3.5 bg-[#0e0e17] border-b border-zinc-800 flex items-center gap-3">
          <Search className="w-4 h-4 text-violet-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search projects, skills, internships, or say 'Show backend'..."
            className="flex-1 bg-transparent border-none text-sm text-white placeholder-zinc-500 focus:outline-none font-['Inter',sans-serif]"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-zinc-500 hover:text-white text-xs px-1.5 py-0.5 rounded bg-zinc-800"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const IconComponent = item.icon || FolderGit2;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-violet-950/60 border border-violet-500/50 text-white'
                      : 'hover:bg-zinc-900 border border-transparent text-zinc-300'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-lg ${
                        isSelected
                          ? 'bg-violet-600 text-white'
                          : 'bg-zinc-900 text-zinc-400 border border-zinc-800'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <span className="text-xs font-semibold block text-white truncate">
                        {item.title}
                      </span>
                      {item.subtitle && (
                        <span className="text-[11px] text-zinc-400 font-mono block truncate">
                          {item.subtitle}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 ml-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400">
                      {item.category}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500" />
                  </div>
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center space-y-3">
              <p className="text-xs text-zinc-400">No direct matches found for "{query}".</p>
              {onOpenAI && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenAI(query);
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  <Bot className="w-4 h-4" />
                  <span>Ask Rafay's AI Assistant instead</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer Shortcut Bar */}
        <div className="p-2.5 bg-[#0e0e17] border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>

          {onOpenAI && (
            <button
              onClick={() => {
                onClose();
                onOpenAI(query || "Tell me about Abdul Rafay's top engineering projects.");
              }}
              className="text-violet-400 hover:text-violet-300 font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
