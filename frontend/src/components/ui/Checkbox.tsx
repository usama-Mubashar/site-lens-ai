import React, { useId } from 'react';
import { Check } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, checked, ...props }, ref) => {
    const generatedId = useId();
    const checkboxId = id || props.name || generatedId;

    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={checkboxId}
          className="relative flex items-start gap-2.5 cursor-pointer select-none text-left group"
        >
          <div className="relative flex items-center justify-center mt-0.5">
            <input
              ref={ref}
              id={checkboxId}
              type="checkbox"
              checked={checked}
              className="peer sr-only"
              {...props}
            />
            <div
              className={twMerge(
                clsx(
                  'w-4 h-4 rounded border transition-colors flex items-center justify-center',
                  'border-slate-300 bg-white group-hover:border-slate-400',
                  'peer-checked:bg-slate-900 peer-checked:border-slate-900',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500/20 peer-focus-visible:border-indigo-600',
                  'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:bg-slate-100',
                  error && 'border-red-400',
                  className
                )
              )}
            >
              <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity stroke-[3]" />
            </div>
          </div>

          {label && (
            <span className="text-xs text-slate-600 leading-normal select-none">
              {label}
            </span>
          )}
        </label>

        {error && (
          <p className="text-xs text-red-600 pl-6 font-normal" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
