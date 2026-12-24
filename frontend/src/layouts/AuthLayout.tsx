import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandPanel } from '../components/brand/BrandPanel';
import { Logo } from '../components/brand/Logo';
import { apiRequest } from '../services/api';

interface AuthLayoutProps { children: React.ReactNode; }

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const [apiConnected, setApiConnected] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    apiRequest('/health')
      .then(() => { if (active) setApiConnected(true); })
      .catch(() => { if (active) setApiConnected(false); });
    return () => { active = false; };
  }, []);

  const showEnvironmentBadge = import.meta.env.MODE !== 'production' || import.meta.env.VITE_SHOW_ENV_BADGES === 'true';

  return (
    <main className="login-shell">
      <BrandPanel />
      <section className="auth-panel" aria-label="Authentication">
        <div className="auth-topbar">
          <div className="lg:hidden"><Logo size="sm" animated /></div>
          {showEnvironmentBadge && (
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${apiConnected === false ? 'border-[var(--danger)] bg-[var(--danger-bg)] text-[var(--danger)]' : 'border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success)]'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${apiConnected === false ? 'bg-[var(--danger)]' : 'bg-[var(--success)]'}`} />
              {apiConnected === false ? 'API Unreachable' : 'API Connected'}
            </span>
          )}
        </div>
        <div className="auth-form-wrapper"><div className="auth-column">{children}</div></div>
        <div className="mt-auto pt-8 text-center text-xs text-[var(--subtle)]">
          <p>Protected by TLS 1.3 <span aria-hidden="true">•</span> Deterministic synthetic auditing engine</p>
          <nav className="mt-2 flex justify-center gap-3" aria-label="Legal">
            <Link to="/privacy" className="hover:text-[var(--muted)]">Privacy</Link><span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-[var(--muted)]">Terms</Link><span aria-hidden="true">·</span>
            <Link to="/status" className="hover:text-[var(--muted)]">Status</Link>
          </nav>
        </div>
      </section>
    </main>
  );
};
