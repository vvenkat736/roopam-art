
'use client';

import React from 'react';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { ProfileProvider } from '@/components/profile-provider';


function MainContent() {
  const content = (
    <div className="flex flex-col min-h-[100dvh] bg-background">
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

  return <ProfileProvider>{content}</ProfileProvider>
}

export default function Home() {
  return <MainContent />;
}
