import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Mail, Loader2 } from 'lucide-react';
import { loginSchema, type LoginFormData } from '../schemas/auth';
import { useAuth } from '../hooks/useAuth';
import { TextField } from '../components/auth/TextField';
import { PasswordField } from '../components/auth/PasswordField';
import { GoogleButton } from '../components/auth/GoogleButton';
import { ApiClientError } from '../services/api';
import { OAuthNoticeModal } from '../components/feedback/OAuthNoticeModal';

function getSafeNext(search: string): string {
  const next = new URLSearchParams(search).get('next');
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/dashboard';
}

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [googleLoading, setGoogleLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [googleOpen, setGoogleOpen] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: async (values) => {
      const result = loginSchema.safeParse(values);
      if (result.success) return { values: result.data, errors: {} };
      const fieldErrors = result.error.issues.reduce<Record<string, { type: string; message: string }>>((accumulator, issue) => {
        const field = String(issue.path[0]);
        if (!accumulator[field]) accumulator[field] = { type: issue.code, message: issue.message };
        return accumulator;
      }, {});
      return { values: {}, errors: fieldErrors };
    },
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = async (data: LoginFormData) => {
    setServerError(null);
    try {
      await login(data);
      navigate(getSafeNext(location.search), { replace: true });
    } catch (error) {
      const message = error instanceof ApiClientError && error.statusCode === 429
        ? 'Too many attempts. Try again in 5 minutes.'
        : 'Invalid email or password';
      setServerError(message);
    }
  };

  const onGoogle = () => {
    setGoogleLoading(true);
    window.setTimeout(() => { setGoogleLoading(false); setGoogleOpen(true); }, 400);
  };

  return (
    <>
      <div className="entrance stagger-1">
        <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[var(--ink)]">Welcome back</h1>
        <p className="mt-2 text-[15px] text-[var(--muted)]">Sign in to access your website audits and regression reports.</p>
      </div>
      <div className="entrance stagger-2 mt-8">
        <GoogleButton loading={googleLoading} onClick={onGoogle} />
      </div>
      <div className="entrance stagger-2 my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-[var(--border)]" /><span className="text-[12px] uppercase tracking-[0.08em] text-[var(--subtle)]">Or continue with email</span><span className="h-px flex-1 bg-[var(--border)]" />
      </div>
      <form className="entrance stagger-3" onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField {...register('email')} id="login-email" label="Work email" type="email" placeholder="name@company.com" autoComplete="username email" inputMode="email" autoFocus required icon={<Mail size={18} aria-hidden="true" />} error={errors.email?.message} disabled={isSubmitting} />
        <div className="mt-0">
          <PasswordField {...register('password')} id="login-password" label="Password" autoComplete="current-password" required error={errors.password?.message} disabled={isSubmitting} />
        </div>
        <div className="remember-row mt-0 flex items-center justify-between">
          <label htmlFor="login-remember" className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-[#374151]">
            <input {...register('rememberMe')} id="login-remember" type="checkbox" className="peer sr-only" disabled={isSubmitting} />
            <span className="flex h-[18px] w-[18px] items-center justify-center rounded border border-[var(--input-border)] bg-white peer-checked:border-[var(--ink)] peer-checked:bg-[var(--ink)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)]"><Check size={13} className="text-white opacity-0 peer-checked:opacity-100" aria-hidden="true" /></span>
            Remember me for 30 days
          </label>
          <Link to="/forgot-password" className="text-sm font-medium text-[var(--accent)] hover:underline">Forgot password?</Link>
        </div>
        <div className="min-h-[52px]" aria-live="polite">
          {serverError && <div role="alert" className="mt-3 flex items-center gap-2 rounded-[var(--radius-md)] border border-[var(--danger-border)] bg-[var(--danger-bg)] p-3 text-[13px] text-[var(--danger)]">{serverError}</div>}
        </div>
        <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="group flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--ink)] text-[15px] font-semibold text-white transition hover:bg-[var(--ink-hover)] active:scale-[.99] disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Signing in...</> : <>Sign In <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></>}
        </button>
      </form>
      <div className="entrance stagger-4 mt-6 border-t border-[#F3F4F6] pt-6 text-center text-sm text-[var(--muted)]">
        Don't have an account? <Link to="/register" className="font-medium text-[var(--accent)] hover:underline">Create an account</Link>
      </div>
      <OAuthNoticeModal isOpen={googleOpen} onClose={() => setGoogleOpen(false)} />
    </>
  );
};
