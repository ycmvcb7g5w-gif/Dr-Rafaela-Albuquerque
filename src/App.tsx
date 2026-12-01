/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SpecialtySection } from './components/SpecialtySection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { LocationSection, LocationTabId } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CustomCursor } from './components/CustomCursor';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [locationTab, setLocationTab] = useState<LocationTabId>('endereco');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    if (prefersReduced) return;
    const container = mainRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const revealSections = gsap.utils.toArray<HTMLElement>(
        'section[data-bg]',
      );

      revealSections.forEach((sec) => {
        const bgColor = sec.getAttribute('data-bg');
        if (!bgColor) return;

        ScrollTrigger.create({
          trigger: sec,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            gsap.to(container, {
              backgroundColor: bgColor,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.to(container, {
              backgroundColor: bgColor,
              duration: 0.45,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleJumpToLocation = (tab: LocationTabId = 'endereco') => {
    setLocationTab(tab);
  };

  return (
    <div ref={mainRef} className="min-h-screen bg-white text-[#2C241E]">
      <CustomCursor />

      <Header onSelectLocationTab={() => handleJumpToLocation('endereco')} />

      <main>
        <HeroSection />

        <SpecialtySection onJumpToLocation={() => handleJumpToLocation('fotos')} />

        <TreatmentsSection
          onSelectServiceForBooking={(title) => setPreselectedService(title)}
        />

        <AboutSection />

        <AppointmentSection preselectedService={preselectedService} />

        <LocationSection
          activeTab={locationTab}
          onTabChange={setLocationTab}
        />
      </main>

      <Footer />

      <FloatingActions />
    </div>
  );
}
