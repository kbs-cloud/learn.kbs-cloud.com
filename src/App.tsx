import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { startAccounts, useAccount } from './profiles/account';

const ActivityFinderPage = lazy(() => import('./pages/ActivityFinderPage').then(module => ({ default: module.ActivityFinderPage })));
const BookReaderPage = lazy(() => import('./pages/BookReaderPage'));
const BooksPage = lazy(() => import('./pages/BooksPage'));
const CrosswordsPage = lazy(() => import('./pages/CrosswordsPage'));
const CustomPathwayPage = lazy(() => import('./pages/CustomPathwayPage').then(module => ({ default: module.CustomPathwayPage })));
const CustomPathwayEditPage = lazy(() => import('./pages/CustomPathwayPage').then(module => ({ default: module.CustomPathwayEditPage })));
const MiniPathwayPage = lazy(() => import('./pages/MiniPathwayPage').then(module => ({ default: module.MiniPathwayPage })));
const PathwaysPage = lazy(() => import('./pages/PathwaysPage'));
const PracticeSetsPage = lazy(() => import('./pages/PracticeSetsPage').then(module => ({ default: module.PracticeSetsPage })));
const ProfilesPage = lazy(() => import('./pages/ProfilesPage').then(module => ({ default: module.ProfilesPage })));
const WordSearchPage = lazy(() => import('./pages/WordSearchPage'));
const WorksheetsPage = lazy(() => import('./pages/WorksheetsPage'));

type RouteContentProps = { pathname: string; children: ReactNode };

class RouteContent extends Component<RouteContentProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previous: RouteContentProps) {
    if (this.state.failed && previous.pathname !== this.props.pathname) this.setState({ failed: false });
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="learn-card no-print space-y-3">
          <p role="alert">This page could not load.</p>
          <button type="button" className="learn-primary" onClick={() => window.location.reload()}>Reload page</button>
        </div>
      );
    }
    return (
      <Suspense fallback={<p role="status" className="no-print text-slate-600">Loading page…</p>}>
        {this.props.children}
      </Suspense>
    );
  }
}

const MathLessonsPage = lazy(() => import('./pages/MathLessonsPage'));

export default function App() {
  const { pathname } = useLocation();
  const { key, active, message } = useAccount();
  const learnerKey = key + active;
  useEffect(startAccounts,[]);
  return (
    <Layout>
      {message && <p role="status" className="no-print mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">{message}</p>}
      <RouteContent pathname={pathname}>
        <Routes>
          <Route path="/profiles" element={<ProfilesPage key={key} />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/pathways" element={<PathwaysPage />} />
          <Route path="/pathways/custom/new" element={<CustomPathwayEditPage key={learnerKey} />} />
          <Route path="/pathways/custom/:customPathwayId/edit" element={<CustomPathwayEditPage key={learnerKey} />} />
          <Route path="/pathways/custom/:customPathwayId" element={<CustomPathwayPage key={learnerKey} />} />
          <Route path="/pathways/:pathwayId/:stepId?" element={<MiniPathwayPage key={learnerKey} />} />
          <Route path="/activities" element={<ActivityFinderPage />} />
          <Route path="/math-lessons/:lessonId?" element={<MathLessonsPage key={learnerKey} />} />
          <Route path="/practice-sets" element={<PracticeSetsPage key={learnerKey} />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/books/:slug" element={<BookReaderPage key={learnerKey} />} />
          <Route path="/worksheets" element={<WorksheetsPage />} />
          <Route path="/word-search" element={<WordSearchPage key={learnerKey} />} />
          <Route path="/crosswords" element={<CrosswordsPage key={learnerKey} />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </RouteContent>
    </Layout>
  );
}
