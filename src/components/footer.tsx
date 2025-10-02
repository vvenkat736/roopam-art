
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Icons } from './icons';
import { useProfile } from './profile-provider';
import { Skeleton } from './ui/skeleton';

const Footer = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { profile, loading } = useProfile();
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    const timer = setInterval(() => {
      setCurrentYear(new Date().getFullYear());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  if (loading) {
    return (
       <footer className="border-t bg-background">
         <div className="container mx-auto px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <Skeleton className="h-8 w-32" />
                <div className="flex gap-4 items-center">
                    <Skeleton className="h-5 w-24" />
                </div>
                 <Skeleton className="h-4 w-48" />
            </div>
         </div>
       </footer>
    )
  }

  if (!profile) return null;

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
           <Link href="/" className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-bold text-base text-foreground">Gambroos den</span>
          </Link>

          <div className="flex gap-4 items-center">
             <a
              href={profile.contact.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </a>
             <a
              href={profile.contact.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={profile.contact.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label="Email"
               className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
