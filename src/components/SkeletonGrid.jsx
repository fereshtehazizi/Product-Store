export default function SkeletonGrid() {
  return (
    <>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-[#111217] border border-[#1E2028] rounded-2xl overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-[#0A0B0F]" />
          <div className="p-5 space-y-3">
            <div className="h-3 w-16 bg-[#1E2028] rounded" />
            <div className="h-4 w-3/4 bg-[#1E2028] rounded" />
            <div className="h-5 w-20 bg-[#1E2028] rounded" />
            <div className="flex gap-3 mt-4">
              <div className="flex-1 h-10 bg-[#1E2028] rounded-xl" />
              <div className="flex-1 h-10 bg-[#390007] rounded-xl opacity-40" />
            </div>

          </div>
        </div>
      ))}
    </>
  );
}