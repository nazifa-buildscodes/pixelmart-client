export default function DashboardSkeleton() {
  return (
    <div className="mx-auto flex max-w-7xl animate-pulse flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
      {/* Sidebar Skeleton */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
            <div className="h-11 w-11 rounded-full bg-slate-200 dark:bg-slate-800" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="h-3 w-14 rounded-full bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>
          <div className="space-y-2">
            {[...Array(7)].map((_, i) => (
              <div
                key={i}
                className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800"
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content Skeleton */}
      <div className="min-w-0 flex-1 space-y-6">
        <div className="h-8 w-48 rounded-lg bg-slate-200 dark:bg-slate-800" />

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-28 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="h-3 w-24 rounded bg-slate-200 dark:bg-slate-800" />
              <div className="mt-4 h-7 w-16 rounded bg-slate-200 dark:bg-slate-800" />
            </div>
          ))}
        </div>

        {/* Chart / Table Block */}
        <div className="h-72 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="h-5 w-52 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-6 h-48 w-full rounded-xl bg-slate-100 dark:bg-slate-800/60" />
        </div>
      </div>
    </div>
  );
}
