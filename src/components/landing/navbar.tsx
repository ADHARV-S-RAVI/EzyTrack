'use client';

import Link from 'next/link';
import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import React from 'react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <AppLogo />
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <AppLogo />
              <div className="flex flex-col space-y-4 pt-8">
                <Link href="#about" className="text-sm font-medium" onClick={() => setIsOpen(false)}>
                  About
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="hidden items-center gap-6 text-sm md:flex">
            <Link
              href="#about"
              className="font-medium text-foreground/60 transition-colors hover:text-foreground/80"
            >
              About
            </Link>
          </nav>
          <Button asChild>
            <Link href="/login">Login / Signup</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
