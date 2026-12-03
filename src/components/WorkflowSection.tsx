import { useScrollReveal } from '../hooks/useScrollReveal';
import AIAgentArchitecture from './AIAgentArchitecture';
import { Brain, Database, Layers } from 'lucide-react';

const ARCHITECTURE_CARDS = [
  {
    icon: Brain,
    title: 'LLM Core Processing',
    description: 'Advanced language models act as the central intelligence, understanding intent, reasoning over context, and generating accurate, on-brand responses.',
    gradient: 'from-pink-500 to-rose-500',
  },
  {
    icon: Database,
    title: 'Memory Systems',
    description: 'Short-term memory keeps conversations coherent while long-term storage preserves customer history for personalized, context-aware interactions.',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Layers,
    title: 'RAG & Multimodal Output',
    description: 'Retrieval-Augmented Generation grounds answers in your data. Text, images, audio, and video outputs are generated through one orchestrated pipeline.',
    gradient: 'from-sky-500 to-cyan-500',
  },
] as const;

export default function WorkflowSection() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 150 });

  return (
    <section
      ref={sectionRef}
      id="workflow"
      aria-labelledby="workflow-heading"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-white/[0.04] transition-colors relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-14 px-2 sm:px-3 md:px-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider mb-5">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              Under the Hood
            </span>
            <h2
              id="workflow-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white tracking-tight"
            >
              AI Agent Architecture
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              See how an AI agent combines LLM reasoning, memory, RAG retrieval, and multimodal
              output to deliver intelligent, context-aware responses powered by your data.
            </p>
          </div>

          <AIAgentArchitecture />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mt-10 sm:mt-12">
            {ARCHITECTURE_CARDS.map((card) => (
              <div
                key={card.title}
                className="scroll-reveal bg-slate-50 dark:bg-white/[0.02] p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/60 dark:hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center mb-5 shadow-lg shadow-indigo-500/20 border border-white/20`}>
                  <card.icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2.5 text-slate-900 dark:text-white">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
