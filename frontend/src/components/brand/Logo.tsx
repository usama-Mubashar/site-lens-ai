import React from 'react';
import { clsx } from 'clsx';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  animated?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = false,
  animated = false,
  className,
}) => (
  <div
    className={clsx('sitelens-logo', `sitelens-logo-${size}`, animated && 'sitelens-logo-animated', className)}
    aria-label="SiteLens AI"
  >
    <div className="sitelens-logo-mark">
      <svg className="sitelens-logo-glyph" viewBox="0 0 36 36" width="36" height="36" fill="none" aria-hidden="true">
        <g className="sitelens-logo-ring">
          <circle cx="18" cy="18" r="11" stroke="currentColor" strokeWidth="2" strokeDasharray="49 20" strokeLinecap="round" />
          <path d="M18 3.5v3M18 29.5v3M3.5 18h3M29.5 18h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle cx="18" cy="18" r="4" fill="var(--logo-accent)" />
      </svg>
    </div>
    <div className="sitelens-logo-copy">
      <div className="sitelens-logo-wordmark-row">
        <span className="sitelens-logo-wordmark">SiteLens</span>
        <span className="sitelens-logo-chip">AI</span>
      </div>
      {showTagline && <span className="sitelens-logo-tagline">Website Performance &amp; UX Auditing</span>}
    </div>
  </div>
);
