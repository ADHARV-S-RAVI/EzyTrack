'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Kanban,
  Menu,
  X,
  CheckCircle,
  ArrowRight,
  GraduationCap,
  Presentation,
  BarChart3,
  Phone,
  MapPin,
  Twitter,
  Github,
  Linkedin,
  Heart,
  Quote,
  Star,
} from 'lucide-react';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

// --- Custom Hooks ---
const useOnScreen = (options: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return [ref, isVisible] as const;
};

const NumberCounter = ({
  target,
  suffix = '+',
}: {
  target: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16); // 60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, isVisible]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

// --- Main Application Component ---
export default function LandingPage() {
  const router = useRouter();
  const { user: authUser } = useUser();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // --- Scroll Effect ---
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Components ---

  const Nav = () => (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo(0, 0)}
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Kanban size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              ProjX Monitor
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              About
            </a>
            <a
              href="#features"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Features
            </a>
            <a
              href="#reviews"
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              Reviews
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {authUser ? (
               <button
                onClick={() => router.push('/student/dashboard')}
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => router.push('/login')}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900"
                >
                  Log In
                </button>
                <button
                  onClick={() => router.push('/login/student')}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <a
              href="#about"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              About
            </a>
            <a
              href="#reviews"
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
            >
              Reviews
            </a>
             {authUser ? (
               <button
                onClick={() => router.push('/student/dashboard')}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              >
                Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => {
                    router.push('/login');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    router.push('/login/student');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:bg-blue-50"
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );

  return (
    <div className="font-sans text-slate-800 bg-slate-50 min-h-screen overflow-x-hidden">
      <style>{`
        .blue-gradient-text {
          background: linear-gradient(90deg, #2563eb, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .blob {
            position: absolute;
            filter: blur(40px);
            z-index: -1;
            opacity: 0.4;
        }
        .slide-up {
          animation: slideUp 0.8s cubic-bezier(0.5, 0, 0, 1) forwards;
          opacity: 0;
          transform: translateY(30px);
        }
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Nav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://i.ibb.co/v41NTDqB/web-Starter-IMG.jpg"
            alt="Background"
            className="w-full h-full object-cover blur-[2px]"
          />
          <div className="absolute inset-0 bg-white/85 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-blue-50/30"></div>
        </div>

        <div className="blob bg-blue-200 w-96 h-96 rounded-full top-0 left-0 -translate-x-1/2 -translate-y-1/2 mix-blend-multiply"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div
              className="text-center lg:text-left slide-up"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/80 border border-blue-100 text-blue-600 text-xs font-semibold mb-6 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                v2.0 Now Available
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                A Simple Project <br />
                <span className="blue-gradient-text">Tracking System</span>{' '}
                <br />
                for Colleges
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Streamline the academic workflow. Students submit effortlessly,
                teachers track progress instantly. The bridge between assignment
                and evaluation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => router.push('/login/student')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-4 rounded-xl shadow-xl shadow-blue-600/20 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
                >
                  Student Portal
                  <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => router.push('/login/teacher')}
                  className="bg-white/80 hover:bg-white text-slate-700 border border-slate-200 font-medium px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm shadow-sm hover:shadow-md"
                >
                  Teacher Portal
                </button>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-slate-500 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-500" /> Free for
                  Students
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-blue-500" /> Real-time
                  Updates
                </div>
              </div>
            </div>

            <div
              className="relative lg:h-[500px] flex items-center justify-center slide-up"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative w-full max-w-lg bg-white p-2 rounded-2xl shadow-2xl border border-slate-200 transform rotate-2 hover:rotate-0 transition-transform duration-500 z-10 group cursor-pointer">
                <img
                  src="https://i.ibb.co/v41NTDqB/web-Starter-IMG.jpg"
                  alt="Project Dashboard Interface"
                  className="w-full h-auto rounded-xl border border-slate-100 transition-transform group-hover:scale-[1.02] duration-500"
                />
                <div className="absolute -right-6 top-12 bg-white p-3 rounded-xl shadow-lg border border-slate-100 animate-bounce hidden sm:block">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="text-xs font-bold text-slate-700">
                      Submission Received
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-100/30 to-transparent rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: 50, label: 'Colleges Partnered', suffix: '+' },
              { val: 12000, label: 'Active Students', suffix: '+' },
              { val: 45000, label: 'Projects Tracked', suffix: '+' },
              { val: 98, label: 'Submission Rate', suffix: '%' },
            ].map((stat, i) => (
              <div
                key={i}
                className="slide-up"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-1">
                  <NumberCounter target={stat.val} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-slate-500 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="about"
            className="text-center max-w-3xl mx-auto mb-16 slide-up"
          >
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase mb-2">
              How it works
            </h2>
            <p className="text-3xl font-bold text-slate-900 mb-4">
              Everything you need to manage academic projects.
            </p>
            <p className="text-slate-600 text-lg">
              A centralized hub connecting students and faculty, replacing
              chaotic email threads with structured workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: GraduationCap,
                color: 'text-blue-600',
                bg: 'bg-blue-100',
                title: 'For Students',
                desc: 'Submit assignments, track deadlines, and get real-time feedback on your work. Never miss a submission date again.',
              },
              {
                icon: Presentation,
                color: 'text-indigo-600',
                bg: 'bg-indigo-100',
                title: 'For Teachers',
                desc: 'Create checklists, manage cohorts, review submissions efficiently, and grade projects in one unified dashboard.',
              },
              {
                icon: BarChart3,
                color: 'text-emerald-600',
                bg: 'bg-emerald-100',
                title: 'Project Evaluation',
                desc: 'Transparent evaluation criteria and progress tracking help maintain academic standards and fair grading.',
              },
            ].map((f, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-slate-100 slide-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div
                  className={`w-14 h-14 ${f.bg} rounded-xl flex items-center justify-center ${f.color} mb-6`}
                >
                  <f.icon size={30} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {f.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section
        id="reviews"
        className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden"
      >
        <div className="absolute top-10 right-10 text-slate-200/50 pointer-events-none">
          <Quote size={120} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-3xl font-bold text-slate-900">
              Loved by Students & Faculty
            </h2>
            <p className="text-slate-600 mt-4">
              See what colleges across India are saying about ProjX Monitor.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'Finally, a way to keep track of 60+ student projects without drowning in emails. The dashboard is incredibly intuitive.',
                name: 'Dr. Rajesh Kumar',
                role: 'HOD CSE, Delhi Tech University',
                initial: 'R',
                color: 'blue',
              },
              {
                quote:
                  'The automated checklists helped our team stay on track for the Final Year Project. Best part? No more missed deadlines!',
                name: 'Ananya Singh',
                role: 'Student, IIT Bombay',
                initial: 'A',
                color: 'purple',
              },
              {
                quote:
                  'Implementation was smooth. The support team helped us set up our entire batch in less than 2 days.',
                name: 'Vijyalakshmi H R',
                role: 'Professor, SNPSU',
                initial: 'V',
                color: 'green',
              },
            ].map((r, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 slide-up"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 italic">"{r.quote}"</p>
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-full bg-${r.color}-100 flex items-center justify-center text-${r.color}-600 font-bold text-lg`}
                  >
                    {r.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{r.name}</h4>
                    <p className="text-xs text-slate-500">{r.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-16 text-center pb-20 bg-slate-50">
        <button
          onClick={() => router.push('/login/student')}
          className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-slate-900 rounded-full hover:bg-slate-800 hover:scale-105 transition-all shadow-lg"
        >
          Start Tracking Now
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
                  <Kanban size={14} />
                </div>
                <span className="font-bold text-lg text-slate-900">
                  ProjX Monitor
                </span>
              </div>
              <p className="text-slate-500 text-sm mb-2 max-w-xs">
                Empowering Indian institutions with smart project management
                tools.
              </p>
              <div className="text-slate-500 text-sm flex flex-col gap-1">
                <span className="flex items-center justify-center md:justify-start gap-2 hover:text-blue-600 transition-colors">
                  <Phone size={14} /> +91 98765 43210
                </span>
                <span className="flex items-center justify-center md:justify-start gap-2">
                  <MapPin size={14} /> Koramangala, Bengaluru, India
                </span>
              </div>
            </div>
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors transform hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-slate-400 border-t border-slate-100 pt-8 flex items-center justify-center gap-1">
            &copy; 2025 ProjX Monitor. Made with{' '}
            <Heart size={14} className="text-red-400 fill-current" /> in India.
          </div>
        </div>
      </footer>
    </div>
  );
}
