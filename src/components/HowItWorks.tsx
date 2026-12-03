import { MessageSquare, Phone, User, Workflow, Settings, Video, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const SERVICES = [
  {
    icon: MessageSquare,
    title: 'Chat Agents',
    description: 'Conversational AI for web, WhatsApp, and social channels that answers questions, resolves support tickets, and qualifies leads around the clock.',
    gradient: 'from-indigo-500 via-blue-500 to-cyan-500',
  },
  {
    icon: Phone,
    title: 'Voice Calling Agents',
    description: 'Natural-sounding AI agents that make and receive calls, book appointments, run surveys, and provide phone support with human-like conversation.',
    gradient: 'from-violet-500 via-indigo-500 to-violet-500',
  },
  {
    icon: User,
    title: 'AI Avatars',
    description: 'Lifelike digital presenters for product demos, training, onboarding, and personalized video — with realistic expressions and your brand style.',
    gradient: 'from-rose-500 via-orange-500 to-rose-500',
  },
  {
    icon: Settings,
    title: 'Custom AI Agents',
    description: 'Purpose-built agents for complex workflows and proprietary systems, designed around your processes, data, and compliance requirements.',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
  },
  {
    icon: Workflow,
    title: 'RAG Data Retrieval',
    description: 'Retrieval-Augmented Generation connects agents to your knowledge base so every answer is grounded in your documents, with clear source attribution.',
    gradient: 'from-cyan-500 via-teal-500 to-emerald-500',
  },
  {
    icon: Video,
    title: 'AI Generated Videos',
    description: 'On-brand marketing videos, explainers, and ad variations produced in hours — with fast revisions and formats for every channel.',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
] as const;

export default function HowItWorks() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 120 });

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-10 right-10 w-96 h-96 bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-violet-500/5 dark:bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16 px-3 sm:px-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            What We Build
          </span>
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white tracking-tight"
          >
            Our AI Agent Services
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            From first conversation to back-office automation, we design, deploy, and optimize AI
            agents around your customer journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {SERVICES.map((service) => (
            <div key={service.title} className="scroll-reveal h-full">
              <div className="relative bg-white dark:bg-white/[0.02] p-7 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/60 dark:hover:border-indigo-500/40 transition-all duration-300 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 h-full flex flex-col group">
                <div className="flex items-center justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/20 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500`}>
                    <service.icon className="w-8 h-8 text-white drop-shadow-lg" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold mb-3 text-slate-900 dark:text-white text-center">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-center text-sm sm:text-base flex-grow">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
