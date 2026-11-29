// src/app/not-found.jsx (or not-found.js)
// Shown automatically for unknown URLs, and when you call notFound() in a page.

import NextLink from "next/link";

export const metadata = {
  title: "Page not found | Wanderlast",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 pt-24 text-center">
      <p className="text-3xl font-extrabold tracking-tight text-[#1a9bc4]">
        Wanderlast
      </p>

      <p
        className="mt-8 text-[7rem] font-light leading-none tracking-tight text-[#1a9bc4]/20 sm:text-[9rem]"
        aria-hidden="true"
      >
        404
      </p>

      <h1 className="-mt-4 text-4xl font-light tracking-tight text-black sm:-mt-6 sm:text-5xl">
        Lost on the way?
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-neutral-600">
        We couldn’t find the page you were looking for. It may have moved, or
        the link may be wrong.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <NextLink
          href="/"
          className="inline-flex h-11 items-center bg-[#1a9bc4] px-8 text-sm text-white transition-opacity hover:opacity-90"
        >
          Back to home
        </NextLink>
        <NextLink
          href="/destinations"
          className="inline-flex h-11 items-center border border-neutral-300 bg-white px-8 text-sm text-black transition-colors hover:border-[#1a9bc4] hover:text-[#1a9bc4]"
        >
          Explore destinations
        </NextLink>
      </div>
    </main>
  );
}
