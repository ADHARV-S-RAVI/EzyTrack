import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="container flex flex-col items-center py-20 text-center md:py-32">
      <h1 className="font-headline text-4xl font-bold tracking-tighter md:text-6xl">
        Project Tracking Made Simple
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
        A simple platform for project tracking, submissions, and evaluation for colleges.
      </p>
      <div className="mt-8 flex gap-4">
        <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/login">
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
