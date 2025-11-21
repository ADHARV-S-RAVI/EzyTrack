import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function LoginSelectionPage() {
  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl font-bold">Welcome to Ezy Tracker</h1>
        <p className="text-muted-foreground">Please select your role to continue</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="w-full max-w-sm transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Student</CardTitle>
            <CardDescription>Login or create a new student account.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild className="w-full">
              <Link href="/login/student">Continue as Student</Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="w-full max-w-sm transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl">Teacher</CardTitle>
            <CardDescription>Login or create a new teacher account.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild className="w-full">
              <Link href="/login/teacher">Continue as Teacher</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
