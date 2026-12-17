import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
        404
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold text-namo-black mb-4">
        Page not found
      </h2>
      <p className="text-gray-500 max-w-md mb-8 text-sm">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
      >
        Back to Rebellion
      </Link>
    </div>
  );
}
