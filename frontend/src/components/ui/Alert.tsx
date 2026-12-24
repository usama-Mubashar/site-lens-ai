import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AlertProps {
  variant?: 'info' | 'warning' | 'error' | 'success';
  title?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  className,
  action,
}) => {
  const styles = {
    info: {
      container: 'bg-sky-50/70 border-sky-200 text-slate-800',
      icon: <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />,
      titleColor: 'text-sky-900',
    },
    warning: {
      container: 'bg-amber-50/80 border-amber-200 text-slate-800',
      icon: <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />,
      titleColor: 'text-amber-900',
    },
    error: {
      container: 'bg-red-50/80 border-red-200 text-slate-800',
      icon: <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />,
      titleColor: 'text-red-900',
    },
    success: {
      container: 'bg-emerald-50/80 border-emerald-200 text-slate-800',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />,
      titleColor: 'text-emerald-900',
    },
  };

  const current = styles[variant];

  return (
    <div
      role="alert"
      className={twMerge(
        clsx(
          'flex gap-3 p-3.5 rounded-lg border text-xs leading-relaxed text-left',
          current.container,
          className
        )
      )}
    >
      {current.icon}
      <div className="flex-1 space-y-1">
        {title && <h4 className={clsx('font-semibold text-xs', current.titleColor)}>{title}</h4>}
        <div className="text-slate-600 text-xs font-normal leading-relaxed">{children}</div>
        {action && <div className="pt-2">{action}</div>}
      </div>
    </div>
  );
};
