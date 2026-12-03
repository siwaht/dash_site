import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    question: 'How long does setup take?',
    answer: 'Most agents launch within 24–48 hours for standard use cases. Custom integrations and complex workflows typically take one to two weeks, depending on your systems and approval process.'
  },
  {
    question: 'Can it integrate with my CRM and existing tools?',
    answer: 'Yes. DashboardX connects with Salesforce, HubSpot, Zoho, Pipedrive, Zendesk, Intercom, Google Calendar, Outlook, Slack, and Microsoft Teams. REST APIs and webhooks are available for custom systems.'
  },
  {
    question: 'What languages are supported?',
    answer: 'Our agents support 30+ languages with automatic language detection, so customers can switch languages naturally without restarting the conversation.'
  },
  {
    question: 'How do you train the AI on our business?',
    answer: 'We ground agents in your knowledge base, website, documents, and past conversations. You also define tone, escalation rules, and guardrails so responses stay accurate and on-brand.'
  },
  {
    question: "What if the AI doesn't know an answer?",
    answer: 'Agents ask clarifying questions when intent is unclear and hand off to a human with full conversation context when needed. You control the thresholds for escalation.'
  },
  {
    question: 'How much does it cost?',
    answer: 'Pricing scales with usage, channels, and the level of customization you need. Book a free consultation and we will recommend a plan based on your expected volume and goals.'
  },
  {
    question: 'Is my customer data secure?',
    answer: 'Yes. Data is encrypted in transit and at rest, isolated per organization, and never used to train shared models. Our infrastructure follows SOC 2-aligned controls and strict access policies.'
  },
  {
    question: "Can I customize the AI's personality?",
    answer: 'Absolutely. You can tune tone, style, vocabulary, and personality — from formal and professional to warm and conversational — and preview changes before they go live.'
  }
] as const;

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 lg:py-28 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300" id="faq" aria-labelledby="faq-heading">
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-indigo-500/5 dark:bg-indigo-900/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl mb-6">
            <HelpCircle className="w-5 h-5 text-indigo-500 dark:text-indigo-400" aria-hidden="true" />
          </div>
          <h2 id="faq-heading" className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Everything you need to know before launching your first AI agent.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'bg-white dark:bg-white/[0.03] border-indigo-300 dark:border-white/[0.1] shadow-lg shadow-indigo-500/5'
                    : 'bg-white/60 dark:bg-white/[0.01] border-slate-200 dark:border-white/[0.05] hover:border-slate-300 dark:hover:border-white/[0.1]'
                }`}
              >
                <h3>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-2xl"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-trigger-${index}`}
                  >
                    <span className="text-slate-900 dark:text-white font-semibold text-base sm:text-lg">{faq.question}</span>
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen ? 'bg-indigo-500/15 rotate-180' : 'bg-slate-100 dark:bg-white/[0.04]'
                    }`}>
                      <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-indigo-500 dark:text-indigo-400' : 'text-slate-500'}`} aria-hidden="true" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${index}`}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
