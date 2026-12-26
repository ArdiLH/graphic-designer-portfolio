import { useEffect, useRef, useState } from 'react';
import { SmoothScroll } from './components/SmoothScroll/SmoothScroll';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Preloader } from './components/Preloader/Preloader';
import { Navigation } from './components/Navigation/Navigation';
import { Hero } from './sections/Hero/Hero';
import { MetricsGrid } from './sections/MetricsGrid/MetricsGrid';
import { PhilosophyMarquee } from './sections/PhilosophyMarquee/PhilosophyMarquee';
import { ProcessSection } from './sections/ProcessSection/ProcessSection';
import { FeaturedHighlight } from './sections/FeaturedHighlight/FeaturedHighlight';
import { ServicesMatrix } from './sections/ServicesMatrix/ServicesMatrix';
import { SelectedWork } from './sections/SelectedWork/SelectedWork';
import { AvailabilityHorizon } from './sections/AvailabilityHorizon/AvailabilityHorizon';
import { DesignPrinciples } from './sections/DesignPrinciples/DesignPrinciples';
import { AboutTimeline } from './sections/AboutTimeline/AboutTimeline';
import { FaqAndStudio } from './sections/FaqAndStudio/FaqAndStudio';
import { TestimonialsAndJournal } from './sections/TestimonialsAndJournal/TestimonialsAndJournal';
import { ContactAndFooter } from './sections/ContactAndFooter/ContactAndFooter';
import { initScrollReveals } from './animations/scrollAnimations';

export function App() {
  const [ready, setReady] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const cleanup = initScrollReveals(rootRef.current);
    return cleanup;
  }, [ready]);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Preloader onComplete={() => setReady(true)} />

      <div ref={rootRef} className="app-shell">
        <Navigation />
        <main>
          <Hero />
          <MetricsGrid />
          <PhilosophyMarquee />
          <ProcessSection />
          <FeaturedHighlight />
          <ServicesMatrix />
          <SelectedWork />
          <AvailabilityHorizon />
          <DesignPrinciples />
          <AboutTimeline />
          <FaqAndStudio />
          <TestimonialsAndJournal />
        </main>
        <ContactAndFooter />
      </div>
    </SmoothScroll>
  );
}

export default App;
