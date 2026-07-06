import { Mail, Sparkles, Clock, ArrowUpRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

// Primary contact address for inbound enquiries.
const CONTACT_EMAIL = 'cc@dashboardx.co';

export default function ContactSection() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 100 });

  return (
    // NOTE: keep id="demo-form" — Header, Hero, VideoFeatureSection and
    // ErrorBoundary all link to #demo-form as the "get in touch" anchor.
    <section
      ref={sectionRef}
      id="demo-form"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 bg-slate-950 relative overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-indigo-900/10 rounded-full blur-[160px]" />
        <div className="absolute -bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-900/10 rounded-full blur-[130px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left: message */}
          <div className="scroll-reveal text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-indigo-500/20 mb-6 shadow-lg">
              <Sparkles className="w-4 h-4 text-indigo-400" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400">
                Start Your AI Transformation
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 tracking-tight"
            >
              Get Your Free Consultation
            </h2>
            <p className="text-slate-400 leading-relaxed text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Discover how AI agents can transform your business operations. Reach out to explore
              voice agents, chat bots, AI avatars, and workflow automation tailored to your needs.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Clock className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                <span>Reply within 24 hours</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <Sparkles className="w-4 h-4 text-violet-400" aria-hidden="true" />
                <span>Free, no-obligation consultation</span>
              </div>
            </div>
          </div>

          {/* Right (the side): contact card */}
          <div className="scroll-reveal" style={{ animationDelay: '0.15s' }}>
            <div className="relative group">
              <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/30 via-violet-500/30 to-indigo-500/30 rounded-3xl blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 sm:p-10 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-6">
                  <Mail className="w-6 h-6 text-indigo-400" aria-hidden="true" />
                </div>

                <p className="text-sm font-medium uppercase tracking-wider text-slate-500 mb-3">
                  Contact us at
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group/link inline-flex items-center gap-2 font-display text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400 hover:from-indigo-300 hover:to-indigo-300 transition-all duration-300 break-all"
                >
                  {CONTACT_EMAIL}
                  <ArrowUpRight className="w-5 h-5 text-indigo-400 flex-shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" aria-hidden="true" />
                </a>

                <p className="mt-6 text-sm text-slate-500">
                  Send us a note about your project and our team will get back to you shortly.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
