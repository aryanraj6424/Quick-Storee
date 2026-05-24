import { type ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  key?: any;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn('bg-white border border-neutral-100 rounded-3xl p-6 shadow-sm', className)}>
      {children}
    </div>
  );
}
