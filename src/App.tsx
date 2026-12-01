/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback } from 'react';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NewsAndGallerySection } from './components/NewsAndGallerySection';
import { PpdbSection } from './components/PpdbSection';
import { ProfileSection } from './components/ProfileSection';
import { ProgramsSection } from './components/ProgramsSection';

export default function App() {
  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-stone-900 flex flex-col">
      <Navbar onNavigateSection={handleNavigateSection} />
      <main className="flex-1">
        <HeroSection onNavigateSection={handleNavigateSection} />
        <ProfileSection />
        <ProgramsSection />
        <NewsAndGallerySection />
        <PpdbSection />
        <ContactAndFooter onNavigateSection={handleNavigateSection} />
      </main>
    </div>
  );
}
