
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Doodle } from '../doodle';
import { profile } from '@/lib/data';

const HeroSection = () => {

  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-1 xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                {profile.name}
              </h1>
              <h2 className="text-2xl font-medium text-muted-foreground sm:text-3xl">
                {profile.title}
              </h2>
              <div className="max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]">
                {profile.bio}
              </div>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row items-center">
              <Link href="#gallery">
                <Button size="lg" className="w-full min-[400px]:w-auto">View Artwork</Button>
              </Link>
              <a href="/resume.pdf" download="Rangapriya-Aravamudhan-Resume.pdf">
                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                </Button>
              </a>
            </div>
             <div className="flex items-center justify-start gap-2 pt-4">
                 <a
                    href={profile.contact.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                    <Button variant="ghost" size="icon"><Twitter className="h-6 w-6" /></Button>
                </a>
                <a
                    href={profile.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Instagram className="h-6 w-6" /></Button>
                </a>
                <a
                    href={profile.contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Linkedin className="h-6 w-6" /></Button>
                </a>
                <a
                    href={`mailto:${profile.contact.email}`}
                    aria-label="Email"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Mail className="h-6 w-6" /></Button>
                </a>
              </div>
          </div>
          <div className="relative hidden xl:block">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-3xl opacity-30"></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-primary/80 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl opacity-50 animate-blob"></div>
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/80 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl opacity-50 animate-blob animation-delay-2000"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/80 rounded-full -translate-x-1/4 -translate-y-1/4 blur-2xl opacity-50 animate-blob animation-delay-4000"></div>
             <style jsx>{`
                .animate-blob {
                  animation: blob 10s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
                @keyframes blob {
                    0% {
                        transform: translate(0px, 0px) scale(1);
                    }
                    33% {
                        transform: translate(40px, -60px) scale(1.2);
                    }
                    66% {
                        transform: translate(-30px, 30px) scale(0.8);
                    }
                    100% {
                        transform: translate(0px, 0px) scale(1);
                    }
                }
            `}</style>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
