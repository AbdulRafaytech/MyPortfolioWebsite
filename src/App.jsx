import React, { useState, useEffect } from 'react';
import BackgroundFX from './components/BackgroundFX';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import CertificateModal from './components/CertificateModal';
import Skills from './components/Skills';
import Education from './components/Education';
import InteractiveTerminal from './components/InteractiveTerminal';
import CommandPalette from './components/CommandPalette';
import AIAssistantWidget from './components/AIAssistantWidget';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Reveal from './components/Reveal';

export default function App() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiExternalQuery, setAiExternalQuery] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleAskAI = (queryText) => {
    setAiExternalQuery({ query: queryText, id: Date.now() });
  };

  // Keyboard shortcuts: Ctrl+K for Terminal, Ctrl+J for Smart Search
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isCmdOrCtrl = e.ctrlKey || e.metaKey;
      if (isCmdOrCtrl && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (isCmdOrCtrl && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Section scroll spy to feed context-aware AI suggestions
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'projects', 'certifications', 'skills', 'education', 'contact'];
      const scrollPos = window.scrollY + 250;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#000000] text-zinc-100 selection:bg-violet-500/30 selection:text-violet-200">
      {/* Interactive Background Particles & Atmospheric Glow */}
      <BackgroundFX />

      {/* Navigation Bar */}
      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Main Content & Scroll Sections */}
      <main className="relative z-10">
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <Reveal variant="fade-up"><About /></Reveal>
        <Reveal variant="fade-up" delay={60}><Experience /></Reveal>
        <Projects onAskAI={handleAskAI} />
        <Reveal variant="scale-in" delay={60}><Certifications onSelectCertificate={(cert) => setSelectedCert(cert)} /></Reveal>
        <Reveal variant="fade-up" delay={60}><Skills /></Reveal>
        <Reveal variant="scale-in" delay={60}><Education /></Reveal>
        <Reveal variant="fade-up" delay={60}><Contact onShowToast={showToast} /></Reveal>
        <Reveal variant="fade-up"><Footer /></Reveal>
      </main>

      {/* Lightbox Modal for Certificate High-Res Inspection */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      {/* Scripted Developer Terminal Console (Independent of API) */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Natural Language Search & Command Palette */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenAI={handleAskAI}
      />

      {/* Floating AI Portfolio Assistant Widget */}
      <AIAssistantWidget
        activeSection={activeSection}
        externalQuery={aiExternalQuery}
      />

      {/* Toast Notification (Offset above AI trigger button) */}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 bg-zinc-900 border border-violet-500/50 text-violet-300 px-4 py-2.5 rounded-xl font-mono text-xs shadow-2xl shadow-black flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
