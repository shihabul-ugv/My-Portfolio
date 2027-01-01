export default function CaseStudyLoading() {
  return (
    <main className="flex-1 relative bg-[#050505] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[440px]"
        style={{
          background:
            "radial-gradient(ellipse 95% 75% at 50% 0%, rgba(37, 99, 235,0.28) 0%, rgba(15, 37, 110,0.22) 42%, rgba(5,5,5,0) 85%)",
        }}
      />

      <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-20 animate-pulse">
        <div className="mb-10">
          <div className="h-4 w-32 rounded-full bg-white/[0.08]" />
        </div>

        {/* Header Skeleton */}
        <div className="text-center max-w-4xl mx-auto mb-14 space-y-5">
          <div className="h-12 sm:h-16 w-4/5 mx-auto rounded-2xl bg-white/[0.08]" />
          <div className="h-4 w-64 mx-auto rounded-full bg-white/[0.06]" />
        </div>

        {/* Lead Summary Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 max-w-5xl mx-auto mb-14">
          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-white/[0.07]" />
            <div className="h-4 w-11/12 rounded bg-white/[0.07]" />
            <div className="h-4 w-3/4 rounded bg-white/[0.07]" />
          </div>
          <div className="space-y-2.5">
            <div className="h-4 w-full rounded bg-white/[0.05]" />
            <div className="h-4 w-10/12 rounded bg-white/[0.05]" />
            <div className="h-4 w-2/3 rounded bg-white/[0.05]" />
          </div>
        </div>

        {/* Cover Image Skeleton */}
        <div className="aspect-[808/632] max-w-4xl mx-auto w-full rounded-2xl bg-[#121212] border border-white/10 mb-16 sm:mb-20" />

        {/* Sidebar + Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 rounded-2xl bg-[#121212] border border-white/10 p-6 sm:p-8 space-y-5">
            <div className="h-6 w-28 rounded bg-white/[0.08]" />
            <div className="h-4 w-full rounded bg-white/[0.05]" />
            <div className="h-4 w-full rounded bg-white/[0.05]" />
            <div className="h-24 w-full rounded bg-white/[0.04]" />
            <div className="h-12 w-full rounded-full bg-white/[0.1]" />
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="h-8 w-64 rounded-lg bg-white/[0.08]" />
            <div className="h-4 w-full rounded bg-white/[0.06]" />
            <div className="h-4 w-5/6 rounded bg-white/[0.06]" />
            <div className="aspect-[16/10] w-full rounded-2xl bg-[#121212] border border-white/10" />
          </div>
        </div>
      </div>
    </main>
  );
}
