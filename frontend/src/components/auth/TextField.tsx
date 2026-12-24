import React, { useId } from 'react';
import { AlertCircle } from 'lucide-react';

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  ({ label, error, icon, id, required, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    return (
      <div className="text-left">
        <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-[var(--text)]">
          {label}{required && <span className="ml-1 text-[var(--danger)]" aria-hidden="true">*</span>}
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--subtle)]">{icon}</span>
          <input
            {...props}
            ref={ref}
            id={inputId}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={`h-12 w-full rounded-[var(--radius-md)] border bg-white pl-11 pr-3.5 text-[15px] text-[var(--text)] placeholder:text-[var(--subtle)] transition ${error ? 'border-[var(--danger)] ring-2 ring-[var(--danger)]/10' : 'border-[var(--input-border)]'} focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 focus:outline-none disabled:cursor-not-allowed disabled:bg-[var(--surface)]`}
          />
        </div>
        <div className="mt-1.5 min-h-[20px]">
          {error && <p id={errorId} role="alert" className="flex items-center gap-1.5 text-[13px] text-[var(--danger)]"><AlertCircle size={14} aria-hidden="true" />{error}</p>}
        </div>
      </div>
    );
  }
);
TextField.displayName = 'TextField';
