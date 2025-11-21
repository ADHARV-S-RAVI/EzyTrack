import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, FileCheck, CheckSquare, Presentation } from 'lucide-react';

const studentFeatures = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Easy Team Formation',
    description: 'Create teams and manage members with a few clicks.',
  },
  {
    icon: <FileCheck className="h-8 w-8 text-primary" />,
    title: 'Simplified Submissions',
    description: 'Upload all your project files, links, and documents in one place.',
  },
  {
    icon: <CheckSquare className="h-8 w-8 text-primary" />,
    title: 'Track Your Marks',
    description: 'View your grades and feedback as soon as they are updated.',
  },
];

const teacherFeatures = [
  {
    icon: <Presentation className="h-8 w-8 text-primary" />,
    title: 'Centralized Dashboard',
    description: 'Track progress of all teams and students from a single view.',
  },
  {
    icon: <FileCheck className="h-8 w-8 text-primary" />,
    title: 'Automated Grading',
    description: 'Use checklists to automatically assign and calculate marks.',
  },
  {
    icon: <CheckSquare className="h-8 w-8 text-primary" />,
    title: 'Generate Reports',
    description: 'Download complete project reports in PDF or Excel format.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="container py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-headline text-3xl font-bold sm:text-4xl">How It Works</h2>
        <p className="mt-4 text-muted-foreground">
          Ezy Tracker streamlines the entire project management process for educational institutions, making it easier for both students and teachers.
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <div className="space-y-8">
          <h3 className="font-headline text-2xl font-bold text-center md:text-left">For Students</h3>
          {studentFeatures.map((feature) => (
            <Card key={feature.title} className="bg-card/50 transition-transform hover:scale-[1.02] hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4">
                {feature.icon}
                <div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="mt-1">{feature.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
        <div className="space-y-8">
          <h3 className="font-headline text-2xl font-bold text-center md:text-left">For Teachers</h3>
          {teacherFeatures.map((feature) => (
            <Card key={feature.title} className="bg-card/50 transition-transform hover:scale-[1.02] hover:shadow-lg">
              <CardHeader className="flex flex-row items-center gap-4">
                {feature.icon}
                <div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription className="mt-1">{feature.description}</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
