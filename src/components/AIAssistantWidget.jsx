import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  X,
  Send,
  Mic,
  MicOff,
  RotateCcw,
  Check,
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  Cpu,
  User,
  MessageSquare,
  Sparkles as SparklesIcon,
} from 'lucide-react';
import { KNOWLEDGE_BASE } from '../../data/knowledge.js';

// Whitelisted client action tags
const ACTION_WHITELIST = new Set([
  'scroll:about',
  'scroll:experience',
  'scroll:projects',
  'scroll:certifications',
  'scroll:skills',
  'scroll:education',
  'scroll:contact',
  'open:contact_form',
  'open:project:ai-parking',
  'open:project:b2b-courier',
  'open:project:saas-auth',
  'open:project:rtech-hr',
  'open:project:rtech-store',
]);

export default function AIAssistantWidget({ activeSection = 'hero', onNavigateSection, externalQuery = null }) {
  const [isOpen, setIsOpen] = useState(false);
  const [greetingVisible, setGreetingVisible] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showContactMiniForm, setShowContactMiniForm] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState('idle'); // idle | sending | sent

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const recognitionRef = useRef(null);
  const lastProcessedExternalRef = useRef(null);

  // Handle external query triggers (e.g. from Project Cards "Ask AI" or Command Palette)
  useEffect(() => {
    if (externalQuery && externalQuery.id !== lastProcessedExternalRef.current) {
      lastProcessedExternalRef.current = externalQuery.id;
      setIsOpen(true);
      setGreetingVisible(false);
      handleSendMessage(externalQuery.query);
    }
  }, [externalQuery]);

  const initialMessage = {
    id: 'welcome',
    role: 'assistant',
    text: `Hello! I am **Abdul Rafay's AI Portfolio Assistant**.\n\nI can answer questions about Rafay's **projects, remote internships, technical stack, academics (NUML BSCS, CGPA 3.38)**, and verified credentials. How can I assist you today?`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem('rafay_ai_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return [initialMessage];
  });

  // Save conversation history to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem('rafay_ai_chat_history', JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Proactive greeting bubble after 8 seconds (shown once per session)
  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem('rafay_ai_greeting_dismissed');
      if (!dismissed) {
        const timer = setTimeout(() => {
          setGreetingVisible(true);
        }, 8000);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const dismissGreeting = (e) => {
    if (e) e.stopPropagation();
    setGreetingVisible(false);
    try {
      sessionStorage.setItem('rafay_ai_greeting_dismissed', 'true');
    } catch {
      // ignore
    }
  };

  // Scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen, showContactMiniForm]);

  // Focus input, trap Tab focus inside dialog, and handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        setIsOpen(false);
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Execute Whitelisted Navigation Actions
  const executeAction = (actionStr) => {
    if (!actionStr || !ACTION_WHITELIST.has(actionStr)) return;

    if (actionStr.startsWith('scroll:')) {
      const targetId = actionStr.replace('scroll:', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (actionStr === 'open:contact_form') {
      setShowContactMiniForm(true);
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (actionStr.startsWith('open:project:')) {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handle Quick Chips
  const quickChips = [
    { label: "💼 I'm Hiring", query: "I am a recruiter/hiring manager. Give me an executive summary of Abdul Rafay's profile, education, internships, key projects, and contact info." },
    { label: '🚀 Show Projects', query: 'Show me Abdul Rafay’s top projects and live demos with GitHub links.' },
    { label: '👤 About Rafay', query: 'Tell me about Abdul Rafay, his education at NUML, and his engineering philosophy.' },
    { label: '📬 Contact Info', query: 'How do I contact Abdul Rafay for an internship or project inquiry?' },
    { label: '🤖 AI Parking', query: 'Explain how the AI Smart Parking System was built and what computer vision stack it uses.' },
    { label: '☕ Java B2B Courier', query: 'Explain the B2B Courier Dispatch & Fleet Settlement System built in Java.' },
  ];

  // Send message to Backend Route /api/chat
  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          messages: messages.concat(userMessage).map((m) => ({
            role: m.role,
            content: m.text,
          })),
          hp: '', // honeypot (empty)
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const botText = data.reply || "I apologize, I could not process that request. Please feel free to reach out directly to Rafay at rafaydev7@gmail.com.";
      
      const botMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: botText,
        action: data.action,
        fallback: data.fallback,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);

      // Execute Action Tag if present
      if (data.action) {
        executeAction(data.action);
      }
    } catch (err) {
      console.warn('API route failed, falling back to local knowledge:', err.message);
      // Offline Local Knowledge Fallback
      const fallbackData = getLocalFallback(query);
      const botMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: `⚡ *Offline Fallback:* ${fallbackData.text}`,
        action: fallbackData.action,
        fallback: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMessage]);
      if (fallbackData.action) executeAction(fallbackData.action);
    } finally {
      setIsLoading(false);
    }
  };

  // Local fallback matcher for complete resilience
  const getLocalFallback = (q) => {
    const query = q.toLowerCase();
    if (query.includes('hire') || query.includes('recruiter') || query.includes('resume')) {
      return {
        text: `**Recruiter Brief for Abdul Rafay:**\n- **Role:** CS Undergraduate & Aspiring Full-Stack Developer\n- **Academics:** NUML Lahore (2024–2028), CGPA 3.38 / 4.00\n- **Internships:** FlyRank AI (Backend AI), InternGrow (React SaaS Frontend)\n- **Core Projects:** AI Smart Parking System (Python/OpenCV), B2B Courier Engine (Java OOP), SaaS Auth (React)\n- **Email:** [rafaydev7@gmail.com](mailto:rafaydev7@gmail.com)`,
        action: 'scroll:contact',
      };
    }
    if (query.includes('project') || query.includes('parking') || query.includes('courier')) {
      return {
        text: `Rafay has engineered 5 core systems:\n1. **AI Smart Parking System** (Python, Computer Vision, Flask)\n2. **B2B Courier Dispatch & Fleet** (Java OOP, MySQL, Routing)\n3. **SaaS Authentication Module** (React, OTP verification, Vercel)\n4. **RTech HR Analytics Portal** (React, Real-time Charts)\n5. **RTech Store Archive** (React, Media Gallery)\n\nAll repositories are public on his [GitHub Profile](https://github.com/AbdulRafaytech).`,
        action: 'scroll:projects',
      };
    }
    if (query.includes('skill') || query.includes('stack')) {
      return {
        text: `**Technical Stack:**\n- **Languages:** Java (OOP), JavaScript (ES6+), Python, Relational SQL, C++\n- **Web:** React 19, Tailwind CSS v4, HTML5/CSS3\n- **Backend:** Node.js, REST APIs, MySQL, SQLite\n- **Currently Learning:** Express.js and MongoDB.`,
        action: 'scroll:skills',
      };
    }
    return {
      text: `Abdul Rafay is a Computer Science undergraduate at NUML Lahore (CGPA 3.38/4.00) specializing in backend architectures and AI-assisted workflows. Contact: [rafaydev7@gmail.com](mailto:rafaydev7@gmail.com).`,
      action: 'scroll:about',
    };
  };

  // Voice Interaction via Web Speech API
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please use text input.');
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSendMessage(transcript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      console.warn('Mic access error:', e);
      setIsListening(false);
    }
  };

  // Clear chat conversation
  const clearChat = () => {
    setMessages([initialMessage]);
    setShowContactMiniForm(false);
    try {
      sessionStorage.removeItem('rafay_ai_chat_history');
    } catch {
      // ignore
    }
  };

  // Submit Mini Contact Form
  const handleMiniContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setContactStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/rafaydev7@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
          _subject: `Inquiry from AI Assistant: ${contactForm.name}`,
        }),
      });

      if (response.ok) {
        setContactStatus('sent');
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            role: 'assistant',
            text: `✅ **Message Received!** Thank you, **${contactForm.name}**. Your note has been delivered directly to Abdul Rafay at **rafaydev7@gmail.com**. He will respond promptly.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setContactForm({ name: '', email: '', message: '' });
        setShowContactMiniForm(false);
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setContactStatus('idle');
      window.location.href = `mailto:rafaydev7@gmail.com?subject=Inquiry from ${encodeURIComponent(contactForm.name)}&body=${encodeURIComponent(contactForm.message)}`;
    }
  };

  // Dynamic Context-Aware Suggestion based on active scroll section
  const getContextSuggestion = () => {
    switch (activeSection) {
      case 'projects':
        return { text: "Viewing Projects: Ask how the AI Parking System detects plates.", query: "Explain the architecture of the AI Smart Parking System." };
      case 'experience':
        return { text: "Viewing Experience: Ask about Rafay's responsibilities at FlyRank AI.", query: "What were Rafay's key contributions at FlyRank AI?" };
      case 'skills':
        return { text: "Viewing Skills: Ask which backend technologies Rafay uses daily.", query: "What is Rafay's primary backend stack and what is he currently learning?" };
      case 'education':
        return { text: "Viewing Education: Ask about his coursework at NUML Lahore.", query: "What is Abdul Rafay's degree, university standing, and CGPA?" };
      case 'certifications':
        return { text: "Viewing Credentials: Ask about his Anthropic AI Fluency certificate.", query: "Tell me about Rafay's Anthropic AI Fluency certification." };
      case 'contact':
        return { text: "Viewing Contact: Ask for Rafay's email and interview availability.", query: "How do I schedule an interview with Abdul Rafay?" };
      default:
        return null;
    }
  };

  const contextSuggestion = getContextSuggestion();

  // Simple Markdown-Lite Renderer with HTML escaping and URL scheme validation
  const renderMarkdown = (text) => {
    if (!text) return null;

    const escapeHtml = (str) =>
      str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const formatInline = (escapedLine) => {
      let formatted = escapedLine.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formatted = formatted.replace(
        /`([^`]+)`/g,
        '<code class="px-1.5 py-0.5 rounded bg-zinc-800 text-violet-300 font-mono text-[11px]">$1</code>'
      );
      formatted = formatted.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawUrl) => {
        const cleanUrl = rawUrl.trim();
        if (/^(https?:\/\/|mailto:)/i.test(cleanUrl)) {
          return `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer" class="text-violet-400 hover:text-violet-300 underline font-medium inline-flex items-center gap-0.5">${label}</a>`;
        }
        return label;
      });
      return formatted;
    };

    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();

      if (!trimmed) {
        return <div key={idx} className="h-2" />;
      }

      const escaped = escapeHtml(trimmed);

      if (trimmed.startsWith('#### ')) {
        return (
          <h4
            key={idx}
            className="text-[11px] font-bold text-violet-300 font-['Montserrat',sans-serif] uppercase tracking-wider mt-2 mb-1"
            dangerouslySetInnerHTML={{ __html: formatInline(escaped.slice(5)) }}
          />
        );
      }

      if (trimmed.startsWith('### ')) {
        return (
          <h3
            key={idx}
            className="text-xs font-bold text-white font-['Montserrat',sans-serif] mt-2 mb-1"
            dangerouslySetInnerHTML={{ __html: formatInline(escaped.slice(4)) }}
          />
        );
      }

      if (trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
        const bulletText = escaped.replace(/^[-•]\s*/, '');
        return (
          <li
            key={idx}
            className="ml-4 list-disc text-zinc-300 leading-relaxed text-xs"
            dangerouslySetInnerHTML={{ __html: formatInline(bulletText) }}
          />
        );
      }

      return (
        <p
          key={idx}
          className="text-zinc-200 leading-relaxed text-xs mb-1.5"
          dangerouslySetInnerHTML={{ __html: formatInline(escaped) }}
        />
      );
    });
  };

  return (
    <>
      {/* 1. Proactive Greeting Bubble (Appears smoothly after 8s once per session) */}
      {greetingVisible && !isOpen && (
        <div
          role="status"
          className="fixed bottom-24 right-6 z-40 max-w-[280px] p-3.5 rounded-2xl bg-[#0a0a0f]/95 border border-violet-500/40 text-zinc-200 shadow-2xl backdrop-blur-xl animate-fade-up flex items-start gap-3"
        >
          <div className="p-1.5 rounded-xl bg-violet-950/70 text-violet-400 border border-violet-800/50 flex-shrink-0 mt-0.5">
            <Bot className="w-4 h-4" />
          </div>
          <div className="flex-1 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-violet-400 font-bold uppercase tracking-wider">
                Rafay's AI Assistant
              </span>
              <button
                onClick={dismissGreeting}
                className="text-zinc-500 hover:text-white p-0.5 transition-colors cursor-pointer"
                aria-label="Dismiss greeting"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-zinc-300 mt-1 leading-snug">
              Hi! Ask me about Rafay's projects, remote internships, or skills.
            </p>
            <button
              onClick={() => {
                dismissGreeting();
                setIsOpen(true);
              }}
              className="mt-2 text-[11px] font-semibold text-violet-300 hover:text-white font-mono inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Chat now</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Floating Round Launcher Button (Bottom-Right) */}
      <button
        onClick={() => {
          dismissGreeting();
          setIsOpen(!isOpen);
        }}
        className={`fixed bottom-6 right-6 z-40 w-13 h-13 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer ${
          isOpen
            ? 'bg-zinc-900 border border-zinc-700 text-zinc-300 hover:text-white'
            : 'bg-gradient-to-tr from-[#7c3aed] to-[#9061f9] hover:from-[#6d28d9] hover:to-[#7c3aed] text-white ring-1 ring-violet-400/30 hover:ring-violet-400/60 shadow-violet-900/40 hover:shadow-[0_0_28px_rgba(124,58,237,0.45)] hover:scale-105'
        }`}
        aria-label={isOpen ? 'Close AI Assistant' : "Open Rafay's AI Assistant"}
        title="Rafay's AI Portfolio Assistant"
      >
        {isOpen ? (
          <X className="w-5 h-5" />
        ) : (
          <div className="relative flex items-center justify-center">
            <Bot className="w-6 h-6" />
            {/* Pulsing Emerald Online Indicator */}
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
          </div>
        )}
      </button>

      {/* 3. Main AI Assistant Chat Window Panel */}
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Rafay's AI Assistant"
          className="fixed z-50 sm:bottom-22 sm:right-6 inset-0 sm:inset-auto sm:w-[390px] sm:h-[580px] sm:max-h-[calc(100dvh-7rem)] w-full h-[100dvh] flex flex-col bg-[#0a0a0f] border border-violet-500/30 sm:rounded-2xl shadow-2xl overflow-hidden backdrop-blur-2xl animate-fade-up text-left"
        >
          {/* Header Bar */}
          <div className="px-4 py-3 bg-[#0d0d14] border-b border-zinc-800/80 flex items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-violet-950/80 border border-violet-700/60 text-violet-400 flex items-center justify-center shadow-inner flex-shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold text-white font-['Montserrat',sans-serif] tracking-wide">
                    Rafay's AI Assistant
                  </h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                </div>
                <p className="text-[10px] text-zinc-400 font-mono leading-none mt-0.5 truncate max-w-[210px]">
                  Answers from Rafay's portfolio
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={clearChat}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/70 transition-colors cursor-pointer"
                title="Clear conversation"
                aria-label="Clear chat"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/70 transition-colors cursor-pointer"
                title="Close Assistant"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mandatory AI Disclaimer Tag */}
          <div className="px-3 py-1 bg-violet-950/30 border-b border-violet-900/30 text-[10px] text-violet-300/80 font-mono text-center flex-shrink-0">
            AI assistant — answers come from Rafay's portfolio, may contain mistakes
          </div>

          {/* Context-Aware Suggestion Banner (If applicable) */}
          {contextSuggestion && (
            <div className="px-3.5 py-1.5 bg-zinc-950/80 border-b border-zinc-800/80 flex items-center justify-between gap-2 flex-shrink-0">
              <span className="text-[11px] text-zinc-300 font-['Inter',sans-serif] truncate">
                {contextSuggestion.text}
              </span>
              <button
                onClick={() => handleSendMessage(contextSuggestion.query)}
                className="text-[10px] font-mono text-violet-400 hover:text-violet-300 font-semibold uppercase flex-shrink-0 cursor-pointer"
              >
                Ask ↵
              </button>
            </div>
          )}

          {/* Messages Feed */}
          <div
            className="flex-1 p-4 overflow-y-auto space-y-3 font-['Inter',sans-serif]"
            aria-live="polite"
          >
            {/* Quick Reply Chips (Starter suggestions) */}
            <div className="pb-2">
              <span className="text-[10px] font-mono uppercase text-zinc-400 font-semibold block mb-1.5">
                Quick Actions &amp; Queries:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {quickChips.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(chip.query)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[#13131c] hover:bg-violet-950/60 border border-zinc-800 hover:border-violet-600/60 text-zinc-300 hover:text-violet-200 transition-all cursor-pointer shadow-sm text-left"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message History */}
            {messages.map((m) => {
              const isUser = m.role === 'user';
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  <div
                    className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-mono mt-0.5 ${
                      isUser
                        ? 'bg-zinc-800 text-zinc-300'
                        : 'bg-violet-950/80 text-violet-400 border border-violet-800/60'
                    }`}
                  >
                    {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl p-3 shadow-md ${
                      isUser
                        ? 'bg-violet-600 text-white rounded-tr-sm'
                        : 'bg-[#12121a] border border-zinc-850 text-zinc-200 rounded-tl-sm'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-xs leading-relaxed text-white whitespace-pre-wrap">{m.text}</p>
                    ) : (
                      <div>{renderMarkdown(m.text)}</div>
                    )}
                    <span className="text-[9px] font-mono text-zinc-400 block text-right mt-1 opacity-70">
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Typing Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-violet-950/80 text-violet-400 border border-violet-800/60 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-2xl bg-[#12121a] border border-zinc-850 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce [animation-delay:0.4s]"></span>
                  <span className="text-[11px] font-mono text-zinc-400 ml-1">Consulting knowledge base...</span>
                </div>
              </div>
            )}

            {/* Inline Contact Mini-Form Handoff */}
            {showContactMiniForm && (
              <div className="p-3.5 rounded-xl bg-[#151522] border border-violet-500/40 shadow-xl space-y-2.5 animate-fade-up">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-['Montserrat',sans-serif] flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-violet-400" /> Dispatch Direct Note to Rafay
                  </span>
                  <button
                    onClick={() => setShowContactMiniForm(false)}
                    className="text-zinc-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-zinc-300 font-['Inter',sans-serif]">
                  Sends directly to <strong className="text-white font-mono">rafaydev7@gmail.com</strong>.
                </p>
                <form onSubmit={handleMiniContactSubmit} className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your Email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500"
                  />
                  <textarea
                    required
                    rows={2}
                    placeholder="Your Message..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-700 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500 resize-none"
                  />
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowContactMiniForm(false)}
                      className="px-3 py-1 rounded-lg text-xs font-mono text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={contactStatus === 'sending'}
                      className="px-3 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs flex items-center gap-1 cursor-pointer disabled:opacity-50"
                    >
                      {contactStatus === 'sending' ? 'Sending...' : 'Send to Rafay'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input & Voice Controls */}
          <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#0d0d14] border-t border-zinc-800/80 flex-shrink-0">
            {isListening && (
              <div className="mb-2 px-3 py-1 rounded-lg bg-rose-950/60 border border-rose-800/60 text-rose-300 text-xs font-mono flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping"></span>
                  Listening... speak your question now
                </span>
                <button onClick={toggleVoiceInput} className="text-xs text-white underline">
                  Stop
                </button>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              {/* Optional Microphone Button */}
              <button
                type="button"
                onClick={toggleVoiceInput}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  isListening
                    ? 'bg-rose-600 text-white border-rose-500'
                    : 'bg-zinc-900 border-zinc-750 text-zinc-400 hover:text-white hover:border-violet-500/60'
                }`}
                title={isListening ? 'Stop listening' : 'Voice question input'}
                aria-label="Voice input toggle"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Rafay's projects, stack, NUML..."
                className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-750 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/80 font-['Inter',sans-serif]"
              />

              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white transition-all cursor-pointer disabled:cursor-not-allowed flex-shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
