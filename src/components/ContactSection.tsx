import { useState } from 'react';
import { Mail, Sparkles, Clock, ArrowUpRight, Copy, Check } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CONTACT_EMAIL = 'cc@dashboardx.co';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      return copied;
    } catch {
      return false;
    }
  }
}

export default function ContactSection() {
  const sectionRef = useScrollReveal({ threshold: 0.1, staggerDelay: 100 });
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(CONTACT_EMAIL);
    if (!success) return;

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    // NOTE: keep id="demo-form" — Header, Hero, AgentShowcase and
    // ErrorBoundary all link to #demo-form as the "get in touch" anchor.
    <section
      ref={sectionRef}
      id="demo-form"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 lg:py-28 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-indigo-300/20 dark:bg-indigo-900/10 rounded-full blur-[160px]" />
        <div className="absolute -bottom-1/4 right-0 w-[500px] h-[500px] bg-violet-300/20 dark:bg-violet-900/10 rounded-full blur-[130px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="scroll-reveal text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white dark:bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-indigo-200 dark:border-indigo-500/20 mb-6 shadow-sm">
              <Sparkles className="w-4 h-4 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-300">
                Start Your AI Transformation
              </span>
            </div>

            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 md:mb-6 tracking-tight"
            >
              Get Your Free Consultation
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Tell us where your team loses time — support, sales, scheduling, or content. We will
              map the right AI agents to your workflow and show you what launch looks like.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center lg:items-start gap-4 sm:gap-8 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                <Clock className="w-4 h-4 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                <span>Reply within 24 hours</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                <Sparkles className="w-4 h-4 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                <span>Free, no-obligation consultation</span>
              </div>
            </div>
          </div>

          <div className="scroll-reveal" style={{ animationDelay: '0.15s' }}>
            <div className="relative group">
              <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/30 via-violet-500/30 to-cyan-500/30 rounded-3xl blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative bg-white dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-white/[0.08] rounded-3xl p-8 sm:p-10 text-center shadow-xl shadow-slate-900/5">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-6">
                  <Mail className="w-6 h-6 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
                </div>

                <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
                  Contact us at
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group/link inline-flex items-center gap-2 font-display text-xl sm:text-2xl md:text-3xl font-bold text-indigo-600 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-indigo-400 dark:via-violet-400 dark:to-cyan-400 hover:text-indigo-500 transition-all duration-300 break-all"
                >
                  {CONTACT_EMAIL}
                  <ArrowUpRight className="w-5 h-5 text-indigo-500 dark:text-indigo-400 flex-shrink-0 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-300" aria-hidden="true" />
                </a>

                <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                  Send a note about your project and our team will get back to you shortly.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=AI%20Agent%20Consultation`}
                    className="inline-flex items-center justify-center gap-2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-slate-700 dark:hover:bg-slate-100 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Send an Email
                  </a>
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-700 dark:bg-white/5 dark:text-slate-200 px-6 py-3 rounded-xl font-semibold text-sm hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 transition-colors"
                    aria-live="polite"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
