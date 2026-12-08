import { useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { Link, NavLink, useLocation, useNavigationType } from 'react-router-dom';
import { LearnerBar } from './LearnerBar';
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  Compass,
  FileSpreadsheet,
  Grid3X3,
  GraduationCap,
  Menu,
  Puzzle,
  Search,
  UsersRound,
  X,
} from 'lucide-react';
import { storageLabel, useAccount } from '../profiles/account';
import { activityFinderReturn } from '../utils/activityFinderReturn';

const primaryLinks = [
  { to: '/activities', label: 'Find activities', icon: Search },
  { to: '/pathways', label: 'Pathways', icon: Compass },
  { to: '/profiles', label: 'Learner profiles', icon: UsersRound },
];

const resourceLinks = [
  { to: '/books', label: 'Books', icon: BookOpen },
  { to: '/worksheets', label: 'Worksheets', icon: FileSpreadsheet },
  { to: '/word-search', label: 'Word searches', icon: Grid3X3 },
  { to: '/crosswords', label: 'Crosswords', icon: Puzzle },
];

function NavigationLink({ item, close }: { item: typeof primaryLinks[number]; close: () => void }) {
  const { to, label, icon: Icon } = item;
  return (
    <NavLink to={to} onClick={close}
      className={({ isActive }) => [
        'flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
        isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-amber-100 hover:text-slate-900',
      ].join(' ')}>
      <Icon size={17} aria-hidden="true" className="shrink-0" />
      {label}
    </NavLink>
  );
}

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
  const [openMenu, setOpenMenu] = useState<'mobile' | 'resources' | null>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const resourcesButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const offlineReady = useSyncExternalStore(subscribeToOfflineReadiness, isOfflineReady);
  const { key, active, data } = useAccount();
  const { pathname, hash, state } = useLocation();
  const previousPath = useRef(pathname);
  const navigationType = useNavigationType();
  const learner = data?.profiles.find(p => p.id === active);
  const returnPathway = learner?.pathways?.find(pathway => pathway.id === state?.customPathwayId);
  const returnToFinder = activityFinderReturn(state);
  const returnToLearner = learner && state?.fromLearnerProfile === learner.id;
  const mobileOpen = openMenu === 'mobile';
  const resourcesOpen = openMenu === 'resources';
  const resourceActive = resourceLinks.some(({ to }) => pathname === to || pathname.startsWith(to + '/'));
  const closeMenu = () => setOpenMenu(null);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (hash || navigationType === 'POP') return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    main.current?.focus({ preventScroll: true });
  }, [hash, navigationType, pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E293B] print:min-h-0">
      <header className="no-print sticky top-0 z-40 border-b border-amber-200/70 bg-[#FDFBF7]/95 backdrop-blur"
        onKeyDown={event => {
          if (event.key !== 'Escape' || !openMenu) return;
          event.preventDefault();
          const trigger = mobileOpen ? mobileButton : resourcesButton;
          closeMenu();
          trigger.current?.focus();
        }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            onClick={closeMenu}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E85D4A] text-white shadow-sm transition-transform group-hover:scale-105">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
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

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {primaryLinks.map(item => <NavigationLink key={item.to} item={item} close={closeMenu} />)}
            <div className="relative" onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
            }}>
              <button type="button" ref={resourcesButton} aria-controls="resource-links" aria-expanded={resourcesOpen}
                onClick={() => setOpenMenu(resourcesOpen ? null : 'resources')}
                className={['flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-amber-100',
                  resourceActive || resourcesOpen ? 'bg-amber-100' : ''].join(' ')}>
                Resources <ChevronDown size={16} aria-hidden="true" className={resourcesOpen ? 'rotate-180' : ''} />
              </button>
              <div id="resource-links" hidden={!resourcesOpen}
                className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-amber-100 bg-white p-1.5 shadow-lg">
                {resourceLinks.map(item => <NavigationLink key={item.to} item={item} close={closeMenu} />)}
              </div>
            </div>
          </nav>

          <button
            type="button"
            ref={mobileButton}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-amber-100 md:hidden"
            onClick={() => setOpenMenu(mobileOpen ? null : 'mobile')}
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            Menu
          </button>
        </div>

        <nav id="mobile-navigation" hidden={!mobileOpen} aria-label="Mobile navigation"
          className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto border-t border-amber-200/70 bg-white px-4 py-3 md:hidden">
          {primaryLinks.map(item => <NavigationLink key={item.to} item={item} close={closeMenu} />)}
          <div className="border-t border-amber-100 pt-2">
            <p className="px-3 text-sm font-semibold text-slate-500">Resources</p>
            <div className="grid grid-cols-2">
              {resourceLinks.map(item => <NavigationLink key={item.to} item={item} close={closeMenu} />)}
            </div>
          </div>
        </nav>
      </header>

      <main ref={main} tabIndex={-1} className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 focus:outline-none sm:px-6 sm:py-8">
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
        {returnToLearner && (
          <Link to="/profiles" className="no-print mb-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" /> Back to learner profile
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
