import { Eye, GitBranch, Shield, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const RAG_FEATURES = [
  {
    icon: Eye,
    title: 'Real-Time Retrieval',
    description: 'Watch agents query your knowledge base and pull the exact passages needed to answer.',
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    icon: GitBranch,
    title: 'Semantic Search',
    description: 'Vector search finds the most relevant information across documents, tickets, and databases.',
    gradient: 'from-cyan-500 to-teal-500',
  },
  {
    icon: Shield,
    title: 'Source Attribution',
    description: 'Every answer includes citations, so your team can verify where information came from.',
    gradient: 'from-teal-500 to-emerald-500',
  },
] as const;

export default function AGUISection() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 150 });

  return (
    <section
      ref={sectionRef}
      id="ag-ui"
      aria-labelledby="ag-ui-heading"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-slate-50 dark:bg-slate-950 transition-colors relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 -right-32 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-14 md:mb-16 px-3 sm:px-4">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Grounded AI
            </span>
            <h2
              id="ag-ui-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white tracking-tight"
            >
              RAG Data Retrieval Technology
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
              Connect agents to your knowledge base, databases, and documents. Answers are generated
              from your real business data — with retrieval visibility and source attribution built in.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="scroll-reveal">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-slate-900 dark:text-white">
                Smart Knowledge Access
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
                Our RAG (Retrieval-Augmented Generation) layer connects AI agents to your knowledge
                base, databases, documents, and APIs — so responses are grounded in your actual
                business data, not generic training data.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                See which sources were queried, how information was retrieved and synthesized, and
                track the full decision path. That transparency makes answers easier to trust, audit,
                and improve.
              </p>
            </div>

            <div className="scroll-reveal bg-white dark:bg-white/[0.02] p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/[0.06] shadow-xl shadow-slate-900/5 dark:shadow-none">
              <div className="space-y-6">
                {RAG_FEATURES.map((feature) => (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/20 border border-white/20`}>
                      <feature.icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1.5">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
