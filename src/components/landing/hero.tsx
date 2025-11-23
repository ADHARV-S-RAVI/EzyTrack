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
    </section>
  );
}
