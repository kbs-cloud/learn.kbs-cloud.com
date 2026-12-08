export function PrintableSheetHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-6 border-b-2 border-slate-800 pb-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            KBS Learn • Printable Worksheet
          </p>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm text-slate-700">
          <div>
            Name: <span className="inline-block w-36 border-b border-slate-400" />
          </div>
          <div>
            Date: <span className="inline-block w-24 border-b border-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
