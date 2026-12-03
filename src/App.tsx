import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import AgentShowcase, { ShowcaseVariant } from './components/AgentShowcase';
import { ThemeProvider } from './contexts/ThemeContext';

// Lazy load below-the-fold sections for better initial load performance.
const Features = lazy(() => import('./components/Features'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const UseCases = lazy(() => import('./components/UseCases'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'));
const AGUISection = lazy(() => import('./components/AGUISection'));
const WorkflowSection = lazy(() => import('./components/WorkflowSection'));
const FAQ = lazy(() => import('./components/FAQ'));

const SectionLoader = () => (
  <div className="py-24 flex items-center justify-center" role="status" aria-label="Loading section">
    <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

const SHOWCASE_SECTIONS: { variant: ShowcaseVariant; alignment: 'left' | 'right' }[] = [
  { variant: 'chat', alignment: 'left' },
  { variant: 'avatar', alignment: 'right' },
  { variant: 'video', alignment: 'left' },
  { variant: 'voice', alignment: 'right' },
];

function App() {
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  const openPrivacy = useCallback(() => setIsPrivacyOpen(true), []);
  const closePrivacy = useCallback(() => setIsPrivacyOpen(false), []);

  useEffect(() => {
    const lenis = new Lenis({ anchors: true });
    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <ErrorBoundary>
        <Suspense fallback={<SectionLoader />}>
          <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
            <Header />
            <main id="main-content">
              <Hero />

              <div id="services" className="space-y-0">
                {SHOWCASE_SECTIONS.map(({ variant, alignment }, index) => (
                  <AgentShowcase
                    key={variant}
                    variant={variant}
                    alignment={alignment}
                    index={index}
                  />
                ))}
              </div>

              <Suspense fallback={<SectionLoader />}>
                <HowItWorks />
                <AGUISection />
                <WorkflowSection />
                <Features />
                <UseCases />
                <FAQ />
                <ContactSection />
              </Suspense>
            </main>
            <Footer onOpenPrivacy={openPrivacy} />

            {isPrivacyOpen && (
              <Suspense fallback={null}>
                <PrivacyPolicy onClose={closePrivacy} />
              </Suspense>
            )}
          </div>
        </Suspense>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
