export default function WorkDetailLoading() {
  return (
    <div className="min-h-screen bg-[#0D0D10] text-zinc-100">
      {/* Top Bar Skeleton */}
      <div className="border-b border-[#272730] bg-[#131317]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="h-5 w-36 animate-pulse rounded bg-zinc-800" />
          <div className="h-5 w-48 animate-pulse rounded bg-zinc-800" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
          <span className="text-sm text-zinc-400">Loading breakdown...</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-10 w-3/4 animate-pulse rounded-lg bg-zinc-800/80" />
            <div className="h-5 w-1/2 animate-pulse rounded bg-zinc-800/60" />
            <div className="h-16 w-full animate-pulse rounded-lg bg-zinc-800/50" />
          </div>
          <div className="h-44 animate-pulse rounded-xl border border-[#272730] bg-[#141418] lg:col-span-5" />
        </div>

        <div className="mt-10 aspect-video w-full animate-pulse rounded-xl border border-[#272730] bg-[#141418]" />
      </div>
    </div>
  );
}
