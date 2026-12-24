import React from 'react';
import { X, KeyRound, ShieldAlert, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

interface OAuthNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseDemo?: () => void;
}

export const OAuthNoticeModal: React.FC<OAuthNoticeModalProps> = ({
  isOpen,
  onClose,
  onUseDemo,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
      aria-labelledby="oauth-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-xl bg-white border border-slate-200 p-6 shadow-modal text-left space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-700">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 id="oauth-modal-title" className="text-sm font-semibold text-slate-900">
                Google OAuth Setup Required
              </h3>
              <p className="text-xs text-slate-500">
                Production credential configuration guide
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
          <p>
            In accordance with production security standards, SiteLens AI does not simulate fake OAuth logins without valid Google developer credentials.
          </p>

          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-slate-900 font-medium text-xs">
              <ShieldAlert className="w-4 h-4 text-amber-600" />
              <span>To activate Google Sign-In in local development:</span>
            </div>
            <ol className="list-decimal pl-5 space-y-1 text-slate-600 font-mono text-[11px]">
              <li>Create credentials in Google Cloud Console &rarr; OAuth 2.0.</li>
              <li>Set Authorized redirect URI to <span className="text-indigo-600">http://localhost:5000/api/auth/google/callback</span>.</li>
              <li>Populate <span className="text-slate-800">GOOGLE_CLIENT_ID</span> &amp; <span className="text-slate-800">GOOGLE_CLIENT_SECRET</span> in <span className="text-slate-800">backend/.env</span>.</li>
            </ol>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          {onUseDemo && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                onClose();
                onUseDemo();
              }}
              rightIcon={<ArrowRight className="w-3.5 h-3.5 text-indigo-600" />}
              className="w-full sm:w-auto text-xs"
            >
              Explore With Demo Mode
            </Button>
          )}

          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onClose}
            className="w-full sm:w-auto text-xs"
          >
            Got it
          </Button>
        </div>
      </div>
    </div>
  );
};
