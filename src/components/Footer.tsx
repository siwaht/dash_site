import { Linkedin, Instagram, Bot, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onOpenPrivacy: () => void;
}

const SERVICES = [
  { label: 'Chat Agents', href: '#chat-agents' },
  { label: 'AI Avatars', href: '#ai-avatars' },
  { label: 'AI Generated Videos', href: '#video-ads' },
  { label: 'Voice Agents', href: '#voice-agents' },
] as const;

const QUICK_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#demo-form' },
] as const;

const SOCIAL_LINKS = [
  { icon: Instagram, href: 'https://www.instagram.com/dashboardx', label: 'Follow DashboardX on Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/dashboardx', label: 'Follow DashboardX on LinkedIn' },
] as const;

export default function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-white/[0.04] relative overflow-hidden pt-16 pb-8 transition-colors duration-300">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-indigo-200/40 dark:bg-indigo-900/10 rounded-full blur-[150px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[500px] h-[500px] bg-violet-200/40 dark:bg-violet-900/10 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
            <div className="space-y-6 text-center md:text-left">
              <a href="#" className="inline-flex items-center gap-2.5 group" aria-label="DashboardX home">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Bot className="w-5 h-5 text-white" aria-hidden="true" />
                </span>
                <span className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  DashboardX
                </span>
              </a>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                Intelligent AI agents for voice, chat, video, and workflow automation — built to work
                24/7 so your team can focus on growth.
              </p>
              <a
                href="mailto:cc@dashboardx.co"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300 transition-colors"
              >
                cc@dashboardx.co
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-bold text-slate-900 dark:text-white mb-6">Our Services</h4>
              <ul className="space-y-3.5">
                {SERVICES.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-bold text-slate-900 dark:text-white mb-6">Quick Links</h4>
              <ul className="space-y-3.5">
                {QUICK_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    onClick={onOpenPrivacy}
                    className="text-sm text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="font-bold text-slate-900 dark:text-white mb-6">Follow Us</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
                Get practical playbooks for deploying AI agents in your business.
              </p>
              <div className="flex gap-3 justify-center md:justify-start">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10 dark:hover:border-white/20 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-slate-500 dark:text-slate-500 text-sm">
            &copy; {currentYear} DashboardX. All rights reserved.
          </p>
          <p className="text-slate-400 dark:text-slate-600 text-xs">
            AI agents that answer, assist, and automate — around the clock.
          </p>
        </div>
      </div>
    </footer>
  );
}
