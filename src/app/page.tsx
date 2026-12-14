"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/ja");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0D0D10] text-sm text-zinc-400">
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/ja" />
      </noscript>
      Redirecting...
    </div>
  );
}
