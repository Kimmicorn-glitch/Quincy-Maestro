"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html>
      <body className="flex min-h-screen items-center justify-center px-6">
        <div className="glass max-w-lg rounded-2xl p-8 text-center">
          <h2 className="font-display text-3xl">Unexpected Error</h2>
          <p className="mt-3 text-sm text-platinum/70">An internal error occurred while rendering this page.</p>
          <Button className="mt-6" onClick={() => reset()}>
            Retry
          </Button>
        </div>
      </body>
    </html>
  );
}
