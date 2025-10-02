
import type { Metadata } from 'next';
import ArtworkGallerySection from '@/components/sections/artwork-gallery-section';
import ContactSection from '@/components/sections/contact-section';
import EducationSection from '@/components/sections/education-section';
import HeroSection from '@/components/sections/hero-section';
import SkillsSection from '@/components/sections/skills-section';
import Header from '@/components/header';
import Footer from '@/components/footer';

export const metadata: Metadata = {
  title: "Gamboo's Den",
  description: "The professional portfolio of Rangapriya.",
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default function Home() {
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
