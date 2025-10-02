'use client';

import React from 'react';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';

function MainContent() {
  return (
    <div className="flex flex-col min-h-[100dvh] bg-background animate-fade-in">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ArtworkGallerySection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function PageContent() {
  return <MainContent />;
}
