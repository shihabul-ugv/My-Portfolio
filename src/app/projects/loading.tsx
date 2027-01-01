export default function ProjectsLoading() {
  return (
    <main className="flex-1 relative bg-[#050505] text-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-20 animate-pulse">
        <div className="mb-10">
          <div className="h-4 w-32 rounded-full bg-white/[0.08]" />
        </div>

        <div className="mb-16 sm:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-10">
          <div className="space-y-4">
            <div className="h-3 w-28 rounded-full bg-[#2563eb]/25" />
            <div className="h-12 sm:h-16 w-72 sm:w-96 rounded-2xl bg-white/[0.08]" />
          </div>
          <div className="max-w-md w-full space-y-2.5">
            <div className="h-4 w-full rounded bg-white/[0.06]" />
            <div className="h-4 w-4/5 rounded bg-white/[0.06]" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`space-y-5 rounded-2xl bg-[#0e0e0e] border border-white/[0.08] p-4 sm:p-5 ${
                i % 2 === 0 ? "md:mt-14" : ""
              }`}
            >
              <div className="aspect-[808/632] w-full rounded-xl bg-white/[0.05]" />
              <div className="space-y-3 px-1">
                <div className="h-3 w-28 rounded bg-white/[0.07]" />
                <div className="h-7 w-3/4 rounded-lg bg-white/[0.08]" />
                <div className="h-4 w-full rounded bg-white/[0.05]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
