export function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <div className="skeleton mb-4 h-40 w-full rounded-xl" />
          <div className="skeleton mb-2 h-4 w-3/4 rounded" />
          <div className="skeleton mb-4 h-3 w-1/2 rounded" />
          <div className="flex items-center justify-between">
            <div className="skeleton h-5 w-20 rounded" />
            <div className="skeleton h-8 w-24 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
}
