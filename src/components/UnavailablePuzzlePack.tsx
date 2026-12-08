import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

export function UnavailablePuzzlePack({ title, browseTo, browseLabel }: {
  title: string;
  browseTo: string;
  browseLabel: string;
}) {
  usePageTitle(title);
  return (
    <section className="learn-card max-w-xl space-y-3">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="text-slate-700">This link may be outdated. Choose a puzzle from the available packs.</p>
      <Link to={browseTo} className="learn-primary">{browseLabel}</Link>
    </section>
  );
}
