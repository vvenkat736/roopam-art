import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AiCommissionForm } from '@/components/ai-commission-form';
import { Mail, PenSquare } from 'lucide-react';
import { Doodle } from '../doodle';

// A placeholder for a general contact form
const GeneralContactForm = () => (
    <div className="text-center p-8 border-2 border-dashed rounded-lg">
        <h3 className="text-lg font-semibold">General Contact Form</h3>
        <p className="text-muted-foreground mt-2">This is a placeholder for a general contact form. For now, please use the commission form or email the artist directly.</p>
    </div>
);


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
                            <CardTitle>General Inquiries</CardTitle>
                            <CardDescription>
                                For questions, collaborations, or any other inquiries, please feel free to reach out.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <GeneralContactForm />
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
