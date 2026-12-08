import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LearnerBar } from './LearnerBar';
import {
  ArrowLeft,
  BookOpen,
  Compass,
  FileSpreadsheet,
  Grid3X3,
  GraduationCap,
  Home,
  Menu,
  Puzzle,
  Search,
  UsersRound,
  X,
} from 'lucide-react';
import { storageLabel, useAccount } from '../profiles/account';
import { activityFinderReturn } from '../utils/activityFinderReturn';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/pathways', label: 'Pathways', icon: Compass },
  { to: '/activities', label: 'Activity Finder', icon: Search },
  { to: '/books', label: 'Books', icon: BookOpen },
  { to: '/worksheets', label: 'Worksheets', icon: FileSpreadsheet },
  { to: '/word-search', label: 'Word Search', icon: Grid3X3 },
  { to: '/crosswords', label: 'Crosswords', icon: Puzzle },
  { to: '/profiles', label: 'Profiles', icon: UsersRound },
];

function subscribeToOfflineReadiness(notify: () => void) {
  const serviceWorker = navigator.serviceWorker;
  serviceWorker?.addEventListener('controllerchange', notify);
  return () => serviceWorker?.removeEventListener('controllerchange', notify);
}

function isOfflineReady() {
  // The worker claims the page after its install has cached the learning materials.
  return !!navigator.serviceWorker?.controller;
}

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const offlineReady = useSyncExternalStore(subscribeToOfflineReadiness, isOfflineReady);
  const { key, active, data } = useAccount();
  const { pathname, state } = useLocation();
  const learner = data?.profiles.find(p => p.id === active);
  const returnPathway = learner?.pathways?.find(pathway => pathway.id === state?.customPathwayId);
  const returnToFinder = activityFinderReturn(state);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E293B] print:min-h-0">
      <header className="no-print sticky top-0 z-40 border-b border-amber-200/70 bg-[#FDFBF7]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setMobileOpen(false)}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E85D4A] text-white shadow-sm transition-transform group-hover:scale-105">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="font-display text-lg font-bold tracking-tight text-slate-900 leading-none">
                KBS Learn
              </div>
              <div className="max-w-36 truncate text-[11px] font-medium text-slate-500 mt-0.5">
                {learner ? learner.name + (learner.access === 'read' ? ' · View only' : '') : 'learn.kbs-cloud.com'}
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold transition-colors xl:px-3 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-amber-100/70 hover:text-slate-900'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-amber-100"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            className="lg:hidden border-t border-amber-200/70 bg-white px-4 py-3 space-y-1"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-amber-50'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {pathname !== '/profiles' && <LearnerBar key={key + active} />}
        {returnPathway && (
          <Link to={`/pathways/custom/${returnPathway.id}`} className="no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /> Back to {returnPathway.title}
          </Link>
        )}
        {returnToFinder && (
          <Link to={returnToFinder} className="no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /> Back to activity results
          </Link>
        )}
        {children}
      </main>

      <footer className="no-print border-t border-amber-200/70 bg-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <span className="font-display font-bold text-slate-800">KBS Learn</span>
            <span className="mx-2 text-slate-300">•</span>
            <span>learn.kbs-cloud.com — 100% Free Public Educational Resources</span>
          </div>
          <div className="text-xs text-slate-500">
            <div role="status" className="font-semibold text-teal-800">{offlineReady && 'Offline practice ready'}</div>
            <div>{storageLabel()}</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
