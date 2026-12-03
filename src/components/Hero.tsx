import AnimatedVisual from './AnimatedVisual';
import { Bot, Clock, TrendingDown, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const STATS = [
  { icon: Clock, value: '24/7', label: 'Always-on availability', color: 'text-indigo-500 dark:text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
  { icon: Bot, value: '10x', label: 'Faster task completion', color: 'text-violet-500 dark:text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
  { icon: TrendingDown, value: '70%', label: 'Lower operating costs', color: 'text-emerald-500 dark:text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
] as const;

export default function Hero() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 100 });

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Hero section"
      className="py-14 sm:py-20 md:py-24 lg:py-28 xl:py-32 text-center bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300"
    >
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-400/20 dark:bg-indigo-600/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-float" style={{ animationDuration: '15s' }} />
        <div className="absolute top-[10%] right-[-5%] w-[400px] h-[400px] bg-violet-400/20 dark:bg-violet-600/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-float" style={{ animationDuration: '18s', animationDelay: '2s' }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-cyan-400/10 dark:bg-blue-600/10 rounded-full blur-[130px] mix-blend-multiply dark:mix-blend-screen animate-float" style={{ animationDuration: '20s', animationDelay: '5s' }} />
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(100,116,139,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(100,116,139,0.12) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black, transparent)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="scroll-reveal inline-flex items-center gap-2 bg-white/80 dark:bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 mb-8 shadow-sm hover:border-indigo-300 dark:hover:border-white/20 transition-all duration-300 group cursor-default">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
            </span>
            <Sparkles className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
              Enterprise AI Agent Platform
            </span>
          </div>

          <h1
            className="scroll-reveal font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 md:mb-8 tracking-tight px-2 text-slate-900 dark:text-white"
            style={{ animationDelay: '0.1s' }}
          >
            Intelligent Automation
            <br />
            <span className="text-gradient relative">
              for Modern Business
              <span className="absolute -inset-1 bg-indigo-500/20 blur-2xl -z-10" aria-hidden="true" />
            </span>
          </h1>

          <p
            className="scroll-reveal text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed px-4 font-light"
            style={{ animationDelay: '0.2s' }}
          >
            Deploy autonomous AI agents for voice, chat, video, and workflows. From 24/7 customer
            support to grounded answers from your own data — secure, multilingual, and built for scale.
          </p>

          <div
            className="scroll-reveal flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 px-4"
            style={{ animationDelay: '0.3s' }}
          >
            <a
              href="#demo-form"
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-8 py-4 rounded-full font-semibold text-base hover:bg-slate-700 dark:hover:bg-slate-100 transition-all duration-300 min-w-[180px] shadow-xl shadow-slate-900/15 dark:shadow-white/20"
              aria-label="Get started with a free consultation"
            >
              Get Started
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/70 dark:bg-white/5 backdrop-blur-md text-slate-700 dark:text-white border border-slate-300 dark:border-white/10 px-8 py-4 rounded-full font-semibold text-base hover:bg-white hover:border-slate-400 dark:hover:bg-white/10 dark:hover:border-white/20 transition-all duration-300 min-w-[180px]"
              aria-label="Explore our AI agent services"
            >
              Explore Services
            </a>
          </div>

          <div
            className="scroll-reveal flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-14 text-xs sm:text-sm text-slate-500 dark:text-slate-500"
            style={{ animationDelay: '0.35s' }}
          >
            {['Free 30-minute strategy call', 'No credit card required', 'Deploy in days, not months'].map(item => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <div
            className="scroll-reveal grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto mb-16 px-4"
            style={{ animationDelay: '0.4s' }}
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/80 dark:bg-white/[0.03] backdrop-blur-xl border border-slate-200/80 dark:border-white/[0.06] p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-white/[0.12] hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group"
              >
                <div className={`p-3 rounded-xl ${stat.bg} ${stat.border} border`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} aria-hidden="true" />
                </div>
                <div className="text-left">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <AnimatedVisual />
        </div>
      </div>
    </section>
  );
}
