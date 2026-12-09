/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { CompetenciesSection } from './components/CompetenciesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  CredentialDetailModal,
  FullCvModal,
  PillarDetailModal,
} from './components/PortfolioModals';
import { PresentCareerSection } from './components/PresentCareerSection';
import type { CredentialItem, OperationalPillar } from './data/profileData';

export default function App() {
  const [selectedPillar, setSelectedPillar] = useState<OperationalPillar | null>(null);
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);
  const [showFullCv, setShowFullCv] = useState(false);

  const contactNameRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      contactNameRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F172A]">
      <Navbar onHireClick={scrollToContact} />

      <main>
        <HeroSection
          onStartConversation={scrollToContact}
          onViewCv={() => setShowFullCv(true)}
        />

        <PresentCareerSection onInspectPillar={(pillar) => setSelectedPillar(pillar)} />

        <CompetenciesSection
          onSelectCredential={(credential) => setSelectedCredential(credential)}
        />

        <ExperienceSection />

        <ContactSection
          nameInputRef={contactNameRef}
          onViewCv={() => setShowFullCv(true)}
        />
      </main>

      {selectedPillar && (
        <PillarDetailModal
          pillar={selectedPillar}
          onClose={() => setSelectedPillar(null)}
        />
      )}

      {selectedCredential && (
        <CredentialDetailModal
          credential={selectedCredential}
          onClose={() => setSelectedCredential(null)}
        />
      )}

      {showFullCv && <FullCvModal onClose={() => setShowFullCv(false)} />}
    </div>
  );
}
