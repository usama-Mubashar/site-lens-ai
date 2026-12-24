import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { User as UserIcon, Mail, Lock, Eye, EyeOff, UserPlus } from 'lucide-react';
import { registerSchema, type RegisterFormData } from '../schemas/auth';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Checkbox } from '../components/ui/Checkbox';
import { Alert } from '../components/ui/Alert';
import { ApiClientError } from '../services/api';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser, loginAsDemo } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [serverNotice, setServerNotice] = useState<{
    type: 'warning' | 'error' | 'success';
    message: string;
    setupInstructions?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setServerNotice(null);
    try {
      const response = await registerUser(data);
      if (response.success) {
        setServerNotice({
          type: 'success',
          message: 'Account created successfully! You can now sign in with your credentials.',
        });
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (err) {
      if (err instanceof ApiClientError) {
        setServerNotice({
          type: 'warning',
          message: err.message,
          setupInstructions: (err.details?.meta as Record<string, string>)?.setupInstructions,
        });
      } else {
        setServerNotice({
          type: 'error',
          message: 'Registration request failed. Please check network connectivity.',
        });
      }
    }
  };

  const handleDemoMode = async () => {
    try {
      await loginAsDemo();
      navigate('/dashboard');
    } catch {
      setServerNotice({
        type: 'error',
        message: 'Could not initialize demo session.',
      });
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Create an account
        </h2>
        <p className="text-xs text-slate-500">
          Start profiling performance, SEO, and accessibility in minutes.
        </p>
      </div>

      {/* Backend Architectural Notice / Feedback Alert */}
      {serverNotice && (
        <Alert
          variant={serverNotice.type}
          title={
            serverNotice.type === 'success'
              ? 'Registration Complete'
              : serverNotice.type === 'warning'
              ? 'PostgreSQL Setup Required'
              : 'Registration Notice'
          }
          action={
            serverNotice.type === 'warning' ? (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDemoMode}
                className="mt-2 text-xs"
              >
                Explore With Demo Mode Instead
              </Button>
            ) : undefined
          }
        >
          {serverNotice.message}
          {serverNotice.setupInstructions && (
            <p className="mt-1 font-mono text-[11px] text-amber-900/90 bg-amber-100/60 p-1.5 rounded">
              {serverNotice.setupInstructions}
            </p>
          )}
        </Alert>
      )}

      {/* Registration Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Full Name */}
        <Input
          {...register('name')}
          id="register-name"
          type="text"
          label="Full name"
          placeholder="Alex Rivera"
          autoComplete="name"
          required
          error={errors.name?.message}
          leftIcon={<UserIcon className="w-4 h-4 text-slate-400" />}
        />

        {/* Email */}
        <Input
          {...register('email')}
          id="register-email"
          type="email"
          label="Work email"
          placeholder="alex@company.com"
          autoComplete="email"
          required
          error={errors.email?.message}
          leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
        />

        {/* Password */}
        <Input
          {...register('password')}
          id="register-password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          placeholder="Min 8 chars, 1 uppercase, 1 number"
          autoComplete="new-password"
          required
          error={errors.password?.message}
          leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
          rightAction={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="p-1 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          }
        />

        {/* Confirm Password */}
        <Input
          {...register('confirmPassword')}
          id="register-confirm-password"
          type={showConfirmPassword ? 'text' : 'password'}
          label="Confirm password"
          placeholder="Repeat your password"
          autoComplete="new-password"
          required
          error={errors.confirmPassword?.message}
          leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
          rightAction={
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="p-1 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500 rounded transition-colors"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              {showConfirmPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          }
        />

        {/* Terms acceptance checkbox */}
        <div className="pt-1">
          <Checkbox
            {...register('acceptTerms')}
            id="register-terms"
            error={errors.acceptTerms?.message}
            label={
              <span>
                I agree to the{' '}
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  className="text-indigo-600 hover:underline font-medium"
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  className="text-indigo-600 hover:underline font-medium"
                >
                  Privacy Policy
                </a>
              </span>
            }
          />
        </div>

        {/* Primary Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isSubmitting}
          className="w-full mt-2"
          leftIcon={<UserPlus className="w-4 h-4" />}
        >
          Create Account
        </Button>
      </form>

      {/* Link to Login */}
      <div className="text-center pt-2 border-t border-slate-100 text-xs text-slate-500">
        Already have an account?{' '}
        <Link
          to="/login"
          className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors focus:outline-none focus:underline"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
};
