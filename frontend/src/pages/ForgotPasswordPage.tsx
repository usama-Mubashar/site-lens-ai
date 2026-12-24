import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import { forgotPasswordSchema, type ForgotPasswordFormData } from '../schemas/auth';
import { authService } from '../services/authService';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';

export const ForgotPasswordPage: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setErrorMsg(null);
    try {
      await authService.forgotPassword(data);
      setSubmittedEmail(data.email);
      setIsSubmitted(true);
    } catch {
      setErrorMsg('Failed to dispatch password recovery request. Please check backend connection.');
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Reset password
        </h2>
        <p className="text-xs text-slate-500">
          Enter your account email and we'll send a secure password reset link.
        </p>
      </div>

      {errorMsg && (
        <Alert variant="error" title="Request Failed">
          {errorMsg}
        </Alert>
      )}

      {isSubmitted ? (
        <div className="space-y-5 py-2">
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 space-y-2 text-left">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-xs">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <span>Password Recovery Link Dispatched</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              If an account exists for <span className="text-slate-900 font-medium">{submittedEmail}</span>, instructions have been sent.
            </p>
          </div>

          <p className="text-xs text-slate-500">
            Check your spam folder if the email does not appear in your inbox within 2 minutes.
          </p>

          <Button
            type="button"
            variant="outline"
            size="md"
            className="w-full"
            onClick={() => setIsSubmitted(false)}
          >
            Try another email address
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            {...register('email')}
            id="forgot-email"
            type="email"
            label="Work email"
            placeholder="name@company.com"
            autoComplete="email"
            required
            error={errors.email?.message}
            leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
            hint="We will dispatch a secure one-time verification link."
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            className="w-full mt-2"
            rightIcon={<Send className="w-4 h-4" />}
          >
            Send Reset Instructions
          </Button>
        </form>
      )}

      {/* Back to Login */}
      <div className="text-center pt-2 border-t border-slate-100">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 font-medium transition-colors focus:outline-none focus:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to sign in</span>
        </Link>
      </div>
    </div>
  );
};
