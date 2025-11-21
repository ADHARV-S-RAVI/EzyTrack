import { AppLogo } from '@/components/app-logo';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <AppLogo />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Ezy Tracker. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
