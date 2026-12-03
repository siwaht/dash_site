import { useEffect } from 'react';
import { X } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

export default function PrivacyPolicy({ onClose }: PrivacyPolicyProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-title"
    >
      <div
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] md:max-h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-5 md:p-6 border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02] sticky top-0 z-10">
          <h1 id="privacy-title" className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-gradient">
            Privacy Policy
          </h1>
          <button
            onClick={onClose}
            className="w-10 h-10 min-w-[40px] min-h-[40px] sm:w-11 sm:h-11 rounded-xl bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 hover:border-indigo-400 flex items-center justify-center transition-all duration-300 group flex-shrink-0"
            aria-label="Close privacy policy"
          >
            <X className="w-5 h-5 text-slate-500 dark:text-slate-400 group-hover:text-indigo-500 transition-colors" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6 text-slate-600 dark:text-slate-400">
          <p className="text-sm">
            <strong>Last Updated:</strong> December 3, 2026
          </p>

          <section>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3">
              1. Introduction
            </h2>
            <p className="mb-3">
              Welcome to DashboardX ("we," "our," or "us"). DashboardX.co provides an enterprise AI agent platform for deploying voice calling agents, chat agents, AI avatars, AI-generated videos, and retrieval-augmented workflow automation.
            </p>
            <p>
              We understand that business and customer data is sensitive. This Privacy Policy explains what information we collect, how we use and protect it, and the choices you have when you use our website and services.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              2. Information We Collect
            </h2>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              2.1 Business & Conversation Data
            </h3>
            <p className="mb-2">
              When you use DashboardX, you may upload, integrate, or connect several types of business data, including:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Knowledge base articles, documents, and website content</li>
              <li>Call recordings, transcripts, and chat conversation logs</li>
              <li>CRM records, calendars, and scheduling data</li>
              <li>Customer contact details and support history</li>
              <li>Analytics, performance metrics, and agent training feedback</li>
              <li>Any other business information you choose to connect to your AI agents</li>
            </ul>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              2.2 Account Information
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Name and contact information</li>
              <li>Email address and phone number</li>
              <li>Company name and role</li>
              <li>Authentication credentials</li>
              <li>Billing and payment information</li>
            </ul>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              2.3 Usage Data
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Platform interaction logs</li>
              <li>Query patterns and analysis requests</li>
              <li>Feature usage statistics</li>
              <li>Performance and error logs</li>
              <li>Device and browser information</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              3. How We Use Your Information
            </h2>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              3.1 Service Delivery
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Ground AI agents in your content using retrieval-augmented generation</li>
              <li>Handle voice, chat, avatar, and video interactions on your behalf</li>
              <li>Route conversations, book appointments, and trigger workflows</li>
              <li>Provide analytics, quality monitoring, and service improvements</li>
            </ul>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              3.2 Critical Commitment: Data Isolation
            </h3>
            <p className="font-semibold bg-slate-100 dark:bg-white/[0.03] p-3 rounded-lg border-l-4 border-indigo-500">
              Your business and customer data is NEVER used to train shared AI models, is NEVER shared across organizations, and is NEVER accessible to other customers. Each organization's data remains completely isolated and is used solely to deliver and improve that organization's AI agents.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              4. Data Security and Protection
            </h2>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              4.1 Encryption
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>End-to-end encryption for data in transit (TLS 1.3)</li>
              <li>AES-256 encryption for data at rest</li>
              <li>Encrypted database connections</li>
              <li>Secure API communications</li>
            </ul>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              4.2 Access Controls
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Multi-factor authentication (MFA)</li>
              <li>Role-based access control (RBAC)</li>
              <li>Principle of least privilege</li>
              <li>Regular access audits and reviews</li>
              <li>Automatic session timeouts</li>
            </ul>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              4.3 Infrastructure Security
            </h3>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>SOC 2 Type II compliant infrastructure</li>
              <li>Regular security assessments and penetration testing</li>
              <li>Isolated tenant environments</li>
              <li>24/7 security monitoring and incident response</li>
              <li>Regular backup and disaster recovery procedures</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              5. Data Retention and Deletion
            </h2>
            <p className="mb-2">
              We retain your enterprise data only as long as necessary to provide our services or as required by law:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li><strong>Active Data:</strong> Retained while your account is active and you continue to use our services</li>
              <li><strong>Account Deletion:</strong> Upon request, we will permanently delete your data within 30 days</li>
              <li><strong>Backup Data:</strong> Deleted from backups within 90 days of deletion request</li>
              <li><strong>Legal Requirements:</strong> Some data may be retained longer if required by law or legal proceedings</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              6. Data Sharing and Disclosure
            </h2>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              6.1 We Do NOT Share Your Enterprise Data
            </h3>
            <p className="mb-3">
              Your enterprise data analyzed through DashboardX is NEVER sold, shared, or disclosed to third parties for marketing or any other purposes.
            </p>

            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2 mt-3">
              6.2 Limited Exceptions
            </h3>
            <p className="mb-2">We may disclose information only in these specific circumstances:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li><strong>With Your Consent:</strong> When you explicitly authorize sharing</li>
              <li><strong>Service Providers:</strong> Trusted third-party providers who assist in service delivery (under strict confidentiality agreements)</li>
              <li><strong>Legal Obligations:</strong> When required by law, subpoena, or court order</li>
              <li><strong>Business Transfers:</strong> In the event of a merger or acquisition (with advance notice to you)</li>
              <li><strong>Security Threats:</strong> To protect against fraud, security threats, or illegal activities</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              7. Your Rights and Controls
            </h2>
            <p className="mb-2">You have the following rights regarding your data:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li><strong>Access:</strong> Request access to your data at any time</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your data</li>
              <li><strong>Export:</strong> Download your data in portable formats</li>
              <li><strong>Restriction:</strong> Limit how we process your data</li>
              <li><strong>Objection:</strong> Object to certain data processing activities</li>
              <li><strong>Portability:</strong> Transfer your data to another service</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              8. Compliance and Certifications
            </h2>
            <p className="mb-2">DashboardX complies with:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>General Data Protection Regulation (GDPR)</li>
              <li>California Consumer Privacy Act (CCPA)</li>
              <li>SOC 2 Type II standards</li>
              <li>ISO 27001 information security standards</li>
              <li>Industry-specific regulations as applicable</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              9. International Data Transfers
            </h2>
            <p className="mb-2">
              If you are located outside the country where our servers are located, your data may be transferred internationally. We ensure that such transfers comply with applicable data protection laws through:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Standard Contractual Clauses (SCCs)</li>
              <li>Adequacy decisions</li>
              <li>Other lawful transfer mechanisms</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              10. Cookies and Tracking Technologies
            </h2>
            <p className="mb-2">
              We use essential cookies and similar technologies to:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Maintain your session and authentication</li>
              <li>Remember your preferences</li>
              <li>Analyze platform usage (aggregated and anonymized)</li>
              <li>Improve user experience</li>
            </ul>
            <p className="mt-2">
              You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              11. Children's Privacy
            </h2>
            <p>
              DashboardX is designed for enterprise use and is not intended for individuals under 18 years of age. We do not knowingly collect information from children.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              12. Changes to This Privacy Policy
            </h2>
            <p className="mb-2">
              We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of significant changes via:
            </p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Email notification to your registered address</li>
              <li>Prominent notice on our platform</li>
              <li>In-app notifications</li>
            </ul>
            <p>
              Your continued use of DashboardX after changes become effective constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-3">
              13. Contact Us
            </h2>
            <p className="mb-3">
              If you have questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-slate-100 dark:bg-white/[0.03] p-4 rounded-lg border-2 border-slate-200 dark:border-white/10">
              <p className="mb-2"><strong>DashboardX Privacy Team</strong></p>
              <p>Email: cc@dashboardx.co</p>
            </div>
          </section>

          <section className="pt-6 border-t-2 border-slate-200 dark:border-white/10">
            <p className="text-sm italic">
              By using DashboardX, you acknowledge that you have read, understood, and agree to be bound by this Privacy Policy. We are committed to protecting your enterprise data with the highest standards of security and confidentiality.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
