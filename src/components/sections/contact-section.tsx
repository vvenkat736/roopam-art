
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AiCommissionForm } from '@/components/ai-commission-form';
import { Mail, PenSquare, Twitter, Instagram, Linkedin, Phone } from 'lucide-react';
import { Doodle } from '../doodle';
import { Icons } from '../icons';
import { useProfile } from '../profile-provider';
import { Skeleton } from '../ui/skeleton';

// A business card component
const BusinessCard = () => {
    const { profile, loading } = useProfile();

    if (loading) {
        return <Skeleton className="h-48 w-full" />
    }

    if (!profile) return null;

    return (
        <div className="p-8 rounded-lg bg-card border-2 border-dashed">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex-shrink-0">
                    <Icons.logo className="h-32 w-32 text-primary" />
                </div>
                <div className="flex-1 space-y-4 text-center md:text-left">
                    <div className="space-y-1">
                        <h3 className="text-2xl font-bold text-primary">{profile.name}</h3>
                        <p className="text-muted-foreground">{profile.title}</p>
                    </div>
                    <div className="space-y-2">
                        <a href={`mailto:${profile.contact.email}`} className="flex items-center justify-center md:justify-start gap-3 hover:text-primary transition-colors">
                            <Mail className="h-5 w-5" />
                            <span>{profile.contact.email}</span>
                        </a>
                    </div>
                     <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
                        <a
                          href={profile.contact.social.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Twitter"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Twitter className="h-6 w-6" />
                        </a>
                        <a
                          href={profile.contact.social.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Instagram"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Instagram className="h-6 w-6" />
                        </a>
                        <a
                          href={profile.contact.social.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn"
                          className="text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Linkedin className="h-6 w-6" />
                        </a>
                     </div>
                </div>
            </div>
        </div>
    )
};


const ContactSection = () => {
  return (
    <section id="contact" className="w-full bg-background relative overflow-hidden">
      <Doodle doodle="leaf" className="top-0 right-0 w-48 h-48 opacity-30 -rotate-90" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Get in Touch
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have a question or a project in mind? Let's connect. Use the AI
              tool to assess a new commission.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="commission" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="commission">
                        <PenSquare className="mr-2 h-4 w-4" />
                        Commission Request
                    </TabsTrigger>
                    <TabsTrigger value="general">
                        <Mail className="mr-2 h-4 w-4" />
                        General Inquiry
                    </TabsTrigger>
                </TabsList>
                <TabsContent value="commission">
                    <Card>
                        <CardHeader>
                            <CardTitle>Commission Request & AI Assessment</CardTitle>
                            <CardDescription>
                                Fill out the form below with your artwork idea. Our AI tool will provide an initial assessment based on the artist's availability and style.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <AiCommissionForm />
                        </CardContent>
                    </Card>
                </TabsContent>
                 <TabsContent value="general">
                    <Card>
                         <CardHeader>
                            <CardTitle>Contact Card</CardTitle>
                            <CardDescription>
                                For questions, collaborations, or any other inquiries, please feel free to reach out.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <BusinessCard />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
