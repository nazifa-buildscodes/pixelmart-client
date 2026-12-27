export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Title / Hero Placeholder */}
      <div className="space-y-3">
        <div className="h-8 w-56 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-80 max-w-full rounded bg-slate-200 dark:bg-slate-800" />
      </div>

      {/* Cards Grid Placeholder */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="h-40 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
            <div className="mt-4 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="mt-2.5 h-3.5 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>
    </div>
  );
}
