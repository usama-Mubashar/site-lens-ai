import React, { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { TextField } from './TextField';

interface PasswordFieldProps extends Omit<React.ComponentProps<typeof TextField>, 'icon' | 'type'> {}

export const PasswordField = React.forwardRef<HTMLInputElement, PasswordFieldProps>((props, ref) => {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <TextField {...props} ref={ref} type={visible ? 'text' : 'password'} icon={<Lock size={18} aria-hidden="true" />} />
      <button
        type="button"
        className="absolute right-2 top-[30px] flex h-8 w-8 items-center justify-center rounded-md text-[var(--subtle)] hover:text-[var(--muted)]"
        onClick={() => setVisible((current) => !current)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        aria-pressed={visible}
      >
        {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
      </button>
    </div>
  );
});
PasswordField.displayName = 'PasswordField';
