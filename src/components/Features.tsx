import { Globe, Brain, Plug, Lock, BarChart3, Sparkles, Clock, MessageCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const PRIMARY_FEATURES = [
  {
    icon: MessageCircle,
    title: 'Natural Conversations',
    description: 'Advanced NLP enables human-like dialogue with context awareness, sentiment analysis, and multi-turn conversations that feel effortless.',
    gradient: 'from-indigo-500 via-violet-500 to-indigo-500',
  },
  {
    icon: Globe,
    title: 'Multilingual Support',
    description: 'Serve customers in 30+ languages with real-time translation, localized responses, and a consistent brand voice in every market.',
    gradient: 'from-rose-500 via-orange-500 to-rose-500',
  },
  {
    icon: Plug,
    title: 'Seamless Integration',
    description: 'Connect your CRM, helpdesk, calendar, and internal tools through pre-built connectors and APIs. Deploy in days, not months.',
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
  },
] as const;

const ADDITIONAL_FEATURES = [
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'SOC 2-aligned controls, encryption in transit and at rest, and strict data isolation.',
  },
  {
    icon: Clock,
    title: '24/7 Availability',
    description: 'Every call, chat, and request is handled instantly — even outside business hours.',
  },
  {
    icon: Brain,
    title: 'Continuous Improvement',
    description: 'Conversation analytics reveal gaps so your agents get better every week.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Track containment, conversion, response time, and ROI from one dashboard.',
  },
  {
    icon: Sparkles,
    title: 'Custom Personalities',
    description: 'Tune tone, style, and guardrails so every agent sounds like your brand.',
  },
] as const;

export default function Features() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 100 });

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-labelledby="features-heading"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-white/[0.04] transition-colors relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16 px-3 sm:px-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Platform Capabilities
          </span>
          <h2
            id="features-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white tracking-tight"
          >
            Everything Your AI Agents Need
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Production-ready capabilities that make every customer conversation faster, smarter, and
            more personal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto mb-10 sm:mb-12 md:mb-14">
          {PRIMARY_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="scroll-reveal relative bg-slate-50 dark:bg-white/[0.02] p-7 sm:p-8 md:p-10 rounded-3xl border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/60 dark:hover:border-indigo-500/40 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full group hover:-translate-y-1"
            >
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20 border border-white/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <feature.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white drop-shadow-lg" aria-hidden="true" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-7xl mx-auto">
          {ADDITIONAL_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="scroll-reveal flex items-start gap-4 bg-slate-50 dark:bg-white/[0.02] p-6 rounded-2xl border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 h-full group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 via-indigo-500 to-violet-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20 border border-white/20 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div className="flex flex-col flex-grow">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
