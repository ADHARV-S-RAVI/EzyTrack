import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, Presentation } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Welcome to ProjX Monitor</CardTitle>
          <CardDescription>Please select your role to continue.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <Link href="/login/student" passHref>
            <Button variant="outline" className="w-full h-20 flex-col justify-center gap-2">
              <GraduationCap className="h-6 w-6" />
              <span className="text-lg font-semibold">Student Portal</span>
            </Button>
          </Link>
          <Link href="/login/teacher" passHref>
            <Button variant="outline" className="w-full h-20 flex-col justify-center gap-2">
              <Presentation className="h-6 w-6" />
              <span className="text-lg font-semibold">Teacher Portal</span>
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
