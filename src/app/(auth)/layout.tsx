import { AppLogo } from '@/components/app-logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center p-4">
      <div className="absolute top-8">
        <AppLogo />
      </div>
      {children}
    </div>
  );
}
