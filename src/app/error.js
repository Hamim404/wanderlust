"use client"; // Error boundaries must be Client Components

// src/app/error.jsx (or error.js)

import { useEffect } from "react";
import NextLink from "next/link";
import { Button } from "@heroui/react";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Send this to your logging service if you have one
    console.error(error);
  }, [error]);

  return (
    <main
      role="alert"
      className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 pt-24 text-center"
    >
      <p className="text-3xl font-extrabold tracking-tight text-[#1a9bc4]">Wanderlast</p>

      <div className="mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <path d="M12 3l9.5 16.5h-19L12 3z" />
          <path d="M12 10v4M12 17h.01" />
        </svg>
      </div>

      <h1 className="mt-6 text-4xl font-light tracking-tight text-black">
        Something went wrong
      </h1>
      <p className="mt-3 max-w-md text-[15px] text-neutral-600">
        We hit an unexpected problem loading this page. You can try again, or head back home.
      </p>

      {/* Only show the technical message while developing */}
      {process.env.NODE_ENV === "development" && error?.message && (
        <p className="mt-4 max-w-xl break-words bg-white px-4 py-3 text-left text-xs text-red-600 shadow-sm ring-1 ring-black/5">
          {error.message}
        </p>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button className="h-11 rounded-none bg-[#1a9bc4] px-8 text-sm text-white" onPress={() => reset()}>
          Try again
        </Button>
        <NextLink
          href="/"
          className="inline-flex h-11 items-center border border-neutral-300 bg-white px-8 text-sm text-black transition-colors hover:border-[#1a9bc4] hover:text-[#1a9bc4]"
        >
          Back to home
        </NextLink>
      </div>
    </main>
  );
}