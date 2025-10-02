
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Download, Mail, Twitter, Instagram, Linkedin, Edit, X, Check, Loader2 } from 'lucide-react';
import { Doodle } from '../doodle';
import { profile as staticProfile } from '@/lib/data';
import { useAdmin } from '@/firebase/auth/use-admin';
import { useDoc } from '@/firebase/firestore/use-doc';
import { useFirestore } from '@/firebase/provider';
import { doc, setDoc } from 'firebase/firestore';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';

type EditableField = 'name' | 'title' | 'bio';

const HeroSection = () => {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const { data: liveProfile, loading: profileLoading } = useDoc<any>('site/profile');
  const db = useFirestore();
  const { toast } = useToast();

  const [profile, setProfile] = useState(staticProfile);
  const [editing, setEditing] = useState<EditableField | null>(null);
  const [pending, setPending] = useState<Partial<Record<EditableField, string>>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (liveProfile) {
      setProfile(prev => ({ ...prev, ...liveProfile }));
    }
  }, [liveProfile]);

  const handleEdit = (field: EditableField) => {
    setEditing(field);
    setPending(prev => ({ ...prev, [field]: profile[field] }));
  };

  const handleCancel = () => {
    setEditing(null);
    setPending({});
  };

  const handleSave = async () => {
    if (!editing || !db) return;
    setIsSaving(true);
    
    const docRef = doc(db, "site", "profile");
    const dataToSave = { [editing]: pending[editing] };

    try {
        await setDoc(docRef, dataToSave, { merge: true });
        
        // Optimistically update local state
        setProfile(prev => ({...prev, ...dataToSave}));

        toast({
            title: 'Success!',
            description: `The '${editing}' field has been updated.`,
        });

        setEditing(null);
        setPending({});
    } catch (error) {
        console.error("Failed to save profile:", error);
        
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'update',
            requestResourceData: dataToSave,
        });
        errorEmitter.emit('permission-error', permissionError);
        
        toast({
            variant: "destructive",
            title: "Save Failed",
            description: "Could not update the profile. Check permissions.",
        });
    } finally {
        setIsSaving(false);
    }
  };

  const renderEditable = (field: EditableField, as: 'h1' | 'h2' | 'p') => {
    const Component = as;
    const isEditingThis = editing === field;
    
    const classNameMap = {
        h1: "text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent",
        h2: "text-2xl font-medium text-muted-foreground sm:text-3xl",
        p: "max-w-[600px] text-foreground/80 md:text-xl min-h-[72px]"
    }

    if (isEditingThis) {
        return (
             <div className="flex items-center gap-2">
                {field === 'bio' ? (
                     <Textarea
                        value={pending[field]}
                        onChange={(e) => setPending(p => ({ ...p, [field]: e.target.value }))}
                        className="w-full"
                        autoFocus
                    />
                ) : (
                    <Input
                        value={pending[field]}
                        onChange={(e) => setPending(p => ({ ...p, [field]: e.target.value }))}
                        className="text-lg"
                        autoFocus
                    />
                )}
                <Button size="icon" onClick={handleSave} disabled={isSaving}>
                    {isSaving ? <Loader2 className="animate-spin" /> : <Check />}
                </Button>
                <Button size="icon" variant="ghost" onClick={handleCancel} disabled={isSaving}>
                    <X />
                </Button>
            </div>
        )
    }

    return (
        <div className="flex items-center gap-2 group">
            <Component className={classNameMap[as]}>{profile[field]}</Component>
            {isAdmin && !editing && (
                 <Button 
                    size="icon" 
                    variant="ghost" 
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleEdit(field)}
                >
                    <Edit className="h-5 w-5" />
                </Button>
            )}
        </div>
    );
  };

  const isLoading = adminLoading || profileLoading;
  if (isLoading && typeof window !== 'undefined') {
    // A simple loading state to prevent flash of old content
    return <section id="home" className="h-[80vh] w-full bg-background flex items-center justify-center"><Loader2 className="h-12 w-12 animate-spin text-primary" /></section>
  }


  return (
    <section id="home" className="relative w-full bg-background overflow-hidden">
      <Doodle doodle="swirl" className="top-0 left-0 w-64 h-64 opacity-50" />
      <Doodle doodle="sparkle" className="bottom-1/4 right-1/4 w-32 h-32" />
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="grid gap-6 lg:grid-cols-1 xl:grid-cols-[1fr_550px] lg:gap-12">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              {renderEditable('name', 'h1')}
              {renderEditable('title', 'h2')}
              {renderEditable('bio', 'p')}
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
                    href={staticProfile.contact.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                    <Button variant="ghost" size="icon"><Twitter className="h-6 w-6" /></Button>
                </a>
                <a
                    href={staticProfile.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Instagram className="h-6 w-6" /></Button>
                </a>
                <a
                    href={staticProfile.contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    >
                     <Button variant="ghost" size="icon"><Linkedin className="h-6 w-6" /></Button>
                </a>
                <a
                    href={`mailto:${staticProfile.contact.email}`}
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
