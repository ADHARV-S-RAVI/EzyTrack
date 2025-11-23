import { Target } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2.5', className)}>
      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
        X
      </div>
      <span className="font-extrabold text-xl tracking-tight text-slate-800">
        ProjX <span className="text-indigo-600">Monitor</span>
      </span>
    </Link>
  );
}
