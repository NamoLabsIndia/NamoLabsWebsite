"use client";

import React, { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
        Rebellion
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-namo-black mb-4">
        Something went wrong
      </h2>
      <p className="text-gray-500 max-w-md mb-8 text-sm">
        An unexpected error occurred while rendering this page.
      </p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-gray-200 px-6 py-3 text-sm font-semibold text-namo-black hover:bg-gray-50 transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
