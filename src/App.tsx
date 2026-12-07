import { Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { ProfilesPage } from './pages/ProfilesPage';
import { startAccounts, useAccount } from './profiles/account';
import { Layout } from './components/Layout';
import { ActivityFinderPage } from './pages/ActivityFinderPage';
import { BookReaderPage } from './pages/BookReaderPage';
import { BooksPage } from './pages/BooksPage';
import { CrosswordsPage } from './pages/CrosswordsPage';
import { CustomPathwayEditPage, CustomPathwayPage } from './pages/CustomPathwayPage';
import { HomePage } from './pages/HomePage';
import { MiniPathwayPage } from './pages/MiniPathwayPage';
import { PathwaysPage } from './pages/PathwaysPage';
import { PracticeSetsPage } from './pages/PracticeSetsPage';
import { WordSearchPage } from './pages/WordSearchPage';
import { WorksheetsPage } from './pages/WorksheetsPage';

export default function App() {
  const { key, active, message } = useAccount();
  const learnerKey = key + active;
  useEffect(startAccounts,[]);
  return (
    <Layout>
      {message && <p role="status" className="no-print mb-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">{message}</p>}
      <Routes>
        <Route path="/profiles" element={<ProfilesPage key={learnerKey} />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/pathways" element={<PathwaysPage />} />
        <Route path="/pathways/custom/new" element={<CustomPathwayEditPage key={learnerKey} />} />
        <Route path="/pathways/custom/:customPathwayId/edit" element={<CustomPathwayEditPage key={learnerKey} />} />
        <Route path="/pathways/custom/:customPathwayId" element={<CustomPathwayPage key={learnerKey} />} />
        <Route path="/pathways/:pathwayId/:stepId?" element={<MiniPathwayPage key={learnerKey} />} />
        <Route path="/activities" element={<ActivityFinderPage />} />
        <Route path="/practice-sets" element={<PracticeSetsPage key={learnerKey} />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/books/:slug" element={<BookReaderPage key={learnerKey} />} />
        <Route path="/worksheets" element={<WorksheetsPage />} />
        <Route path="/word-search" element={<WordSearchPage key={learnerKey} />} />
        <Route path="/crosswords" element={<CrosswordsPage key={learnerKey} />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  );
}
