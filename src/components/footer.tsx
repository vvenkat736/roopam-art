
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Icons } from './icons';
import { useProfile } from './profile-provider';
import { Skeleton } from './ui/skeleton';
import { EditableLink } from './sections/editable-link';
import { useFirestore } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const Footer = ({ isAdmin }: { isAdmin?: boolean }) => {
  const { profile, loading } = useProfile();
  const db = useFirestore();
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    const timer = setInterval(() => {
      setCurrentYear(new Date().getFullYear());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleSocialSave = (socialField: 'twitter' | 'instagram' | 'linkedin') => async (value: string) => {
    if (!profile || !db) return;
    const profileRef = doc(db, 'site', 'profile');
    const updatedData = { 
        ...profile, 
        contact: { 
            ...profile.contact, 
            social: {
                ...profile.contact.social,
                [socialField]: value 
            }
        } 
    };
    
    setDoc(profileRef, updatedData, { merge: true })
      .catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: profileRef.path,
          operation: 'update',
          requestResourceData: { contact: { social: { [socialField]: value } } },
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const handleEmailSave = async (value: string) => {
    if (!profile || !db) return;
    const profileRef = doc(db, 'site', 'profile');
    const updatedData = { 
        ...profile, 
        contact: { 
            ...profile.contact,
            email: value
        }
    };
    setDoc(profileRef, updatedData, { merge: true })
        .catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
            path: profileRef.path,
            operation: 'update',
            requestResourceData: { contact: { email: value } },
            });
            errorEmitter.emit('permission-error', permissionError);
        });
  };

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
             <EditableLink
              href={profile.contact.social.twitter}
              onSave={handleSocialSave('twitter')}
              isAdmin={!!isAdmin}
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </EditableLink>
             <EditableLink
              href={profile.contact.social.instagram}
              onSave={handleSocialSave('instagram')}
              isAdmin={!!isAdmin}
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </EditableLink>
            <EditableLink
              href={profile.contact.social.linkedin}
              onSave={handleSocialSave('linkedin')}
              isAdmin={!!isAdmin}
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </EditableLink>
            <EditableLink
              href={`mailto:${profile.contact.email}`}
              onSave={handleEmailSave}
              isAdmin={!!isAdmin}
              isMail
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </EditableLink>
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
