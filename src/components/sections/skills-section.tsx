import React from 'react';
import { skills } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Doodle } from '../doodle';

const SkillsSection = () => {
  return (
    <section id="skills" className="w-full bg-background relative">
       <Doodle doodle="lines" className="top-10 right-10 w-48 h-48 opacity-30" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Skills & Expertise
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A blend of creative talent and technical knowledge, allowing for a
              unique multi-disciplinary approach.
            </p>
          </div>
        </div>

        <Tabs defaultValue={skills[0].category} className="w-full max-w-4xl mx-auto">
          <TabsList className={`grid w-full grid-cols-${skills.length}`}>
            {skills.map((category) => (
              <TabsTrigger key={category.category} value={category.category}>
                {category.category}
              </TabsTrigger>
            ))}
          </TabsList>
          {skills.map((category) => (
            <TabsContent key={category.category} value={category.category}>
              <Card>
                <CardContent className="p-6 space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium text-foreground text-left">{skill.name}</h3>
                        <span className="text-sm font-medium text-primary">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} aria-label={`${skill.name} proficiency`} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default SkillsSection;