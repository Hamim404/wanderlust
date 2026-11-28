// src/app/loading.jsx
// Shown automatically by Next.js while a page is loading.
// Put it in src/app/ for the whole site, or inside a route folder
// (e.g. src/app/destinations/loading.jsx) for just that section.

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 pt-24"
    >
      {/* Brand */}
      <p className="text-3xl font-extrabold tracking-tight text-[#1a9bc4]">
        Wanderlust
      </p>

      {/* Spinner */}
      <div className="relative mt-8 h-14 w-14">
        <span className="absolute inset-0 rounded-full border-4 border-[#1a9bc4]/15" />
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#1a9bc4] motion-reduce:animate-none" />
        {/* small plane-ish dot in the middle */}
        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1a9bc4]" />
      </div>

      {/* Text */}
      <p className="mt-6 text-lg font-light tracking-tight text-black">
        Loading your adventure
      </p>

      {/* Bouncing dots */}
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#1a9bc4] motion-reduce:animate-none"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </div>

      <span className="sr-only">Loading, please wait…</span>
    </main>
  );
}
