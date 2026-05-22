export const LoadingSkeleton = () => (
  <div className="grid gap-3 rounded-lg border border-white/70 bg-white/60 p-4">
    <div className="h-4 w-1/3 animate-pulse rounded-lg bg-[#eadbd3]" />
    <div className="h-10 animate-pulse rounded-lg bg-[#f3e8e1]" />
    <div className="h-10 animate-pulse rounded-lg bg-[#f3e8e1]" />
    <div className="h-10 animate-pulse rounded-lg bg-[#f3e8e1]" />
  </div>
);
