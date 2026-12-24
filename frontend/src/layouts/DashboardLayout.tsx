import React from 'react';
import { Logo } from '../components/brand/Logo';
import { useAuth } from '../hooks/useAuth';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { LogOut, LayoutDashboard, Compass, LineChart, FileText } from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const CURRENT_YEAR = new Date().getFullYear();

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { user, isDemo, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Application Header */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Logo size="sm" />

            <nav className="hidden md:flex items-center gap-1">
              <a
                href="#overview"
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-md text-slate-900 bg-slate-100/80 border border-slate-200"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-indigo-600" />
                <span>Overview</span>
              </a>
              <a
                href="#audits"
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <Compass className="w-3.5 h-3.5 text-slate-400" />
                <span>Audits</span>
              </a>
              <a
                href="#vitals"
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <LineChart className="w-3.5 h-3.5 text-slate-400" />
                <span>Core Vitals</span>
              </a>
              <a
                href="#reports"
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>Reports</span>
              </a>
            </nav>
          </div>

          {/* User profile & action controls */}
          <div className="flex items-center gap-3">
            {isDemo && (
              <Badge variant="warning" size="sm" dot>
                Demo Sandbox
              </Badge>
            )}

            <div className="hidden sm:flex items-center gap-2.5 px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50/60 text-left">
              <div className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-semibold">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div className="text-xs">
                <div className="font-medium text-slate-800 leading-none">
                  {user?.name || 'Developer'}
                </div>
                <div className="text-[10px] text-slate-500 leading-none mt-1">
                  {user?.email || 'user@sitelens.ai'}
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              leftIcon={<LogOut className="w-3.5 h-3.5 text-slate-500" />}
              className="text-xs h-8"
              title="Sign out"
            >
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>SiteLens AI &copy; {CURRENT_YEAR} &bull; Website Auditing &amp; Performance Platform</span>
          <span className="text-slate-400">Light-First Architecture</span>
        </div>
      </footer>
    </div>
  );
};
