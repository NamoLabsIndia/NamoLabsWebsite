"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="site flex min-h-screen items-center bg-paper px-5 text-char md:px-8">
      <div className="max-w-2xl">
        <h1 className="display text-[clamp(36px,5vw,72px)]">
          Something <span className="text-rb">went wrong.</span>
        </h1>
        <p className="mt-5 text-[12px] leading-[1.6]">
          An unexpected error occurred while loading this page. Try again, or head back home.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <button type="button" onClick={() => reset()} className="label inline-flex h-9 items-center bg-rb px-4 text-white hover:bg-char">
            Try again
          </button>
          <Link href="/" className="label inline-flex h-9 items-center bg-char px-4 text-white hover:bg-rb">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
