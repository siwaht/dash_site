import { Headphones, ShoppingCart, Calendar, HelpCircle, Users, Building2, Settings, TrendingUp, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CASES = [
  {
    icon: Headphones,
    industry: 'Customer Support',
    title: 'Support Automation',
    subtitle: 'Resolve tickets instantly and route complex issues to the right human.',
    gradient: 'from-indigo-500 via-violet-500 to-purple-500',
  },
  {
    icon: ShoppingCart,
    industry: 'E-Commerce',
    title: 'Sales Assistant',
    subtitle: 'Guide shoppers to the right product and recover abandoned carts.',
    gradient: 'from-pink-500 via-rose-500 to-orange-500',
  },
  {
    icon: Calendar,
    industry: 'Scheduling',
    title: 'Appointment Booking',
    subtitle: 'Book, reschedule, and remind customers without phone tag.',
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
  },
  {
    icon: HelpCircle,
    industry: 'Knowledge Base',
    title: 'FAQ Automation',
    subtitle: 'Deliver grounded answers from your docs with source citations.',
    gradient: 'from-teal-500 via-emerald-500 to-amber-500',
  },
  {
    icon: Users,
    industry: 'Lead Generation',
    title: 'Lead Qualification',
    subtitle: 'Score intent, enrich records, and hand sales only qualified leads.',
    gradient: 'from-violet-500 via-purple-500 to-pink-500',
  },
  {
    icon: Building2,
    industry: 'Enterprise',
    title: 'Internal Support',
    subtitle: 'Give employees instant answers for IT, HR, and operations.',
    gradient: 'from-cyan-500 via-teal-500 to-emerald-500',
  },
  {
    icon: Settings,
    industry: 'Custom Workflows',
    title: 'System Integration',
    subtitle: 'Automate proprietary processes across legacy and modern tools.',
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
  },
  {
    icon: TrendingUp,
    industry: 'Marketing',
    title: 'Video Ad Campaigns',
    subtitle: 'Launch and A/B test personalized video ads in days, not weeks.',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-500',
  },
] as const;

export default function UseCases() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 100 });

  return (
    <section
      ref={sectionRef}
      id="use-cases"
      aria-labelledby="use-cases-heading"
      className="py-16 sm:py-20 md:py-24 lg:py-28 bg-white dark:bg-slate-900/40 border-y border-slate-200 dark:border-white/[0.04] transition-colors relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-mesh-gradient-alt pointer-events-none opacity-[0.06] dark:opacity-[0.12]" aria-hidden="true" />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-14 md:mb-16 px-3 sm:px-4">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Use Cases
          </span>
          <h2
            id="use-cases-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-slate-900 dark:text-white tracking-tight"
          >
            Real-World Applications
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            One platform, every customer touchpoint. Here is where DashboardX agents create measurable
            impact.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 max-w-7xl mx-auto">
          {CASES.map((useCase) => (
            <div
              key={useCase.title}
              className="scroll-reveal group relative bg-slate-50 dark:bg-white/[0.02] p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-white/[0.06] hover:border-indigo-400/60 dark:hover:border-indigo-500/40 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1.5 h-full flex flex-col"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

              <div className="relative z-10 flex flex-col h-full">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center shadow-lg shadow-indigo-500/20 border border-white/20 mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                  <useCase.icon className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-lg" aria-hidden="true" />
                </div>

                <span className="inline-flex self-start px-3 py-1 bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 text-[11px] font-semibold rounded-full border border-slate-200 dark:border-white/[0.08] mb-4">
                  {useCase.industry}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {useCase.title}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {useCase.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
