import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="glass rounded-2xl p-8 text-center">
        <h1 className="font-display text-4xl">Page Not Found</h1>
        <p className="mt-2 text-sm text-platinum/70">The requested page does not exist.</p>
        <Link href="/" className="mt-5 inline-block">
          <Button>Back Home</Button>
        </Link>
      </div>
    </section>
  );
}
