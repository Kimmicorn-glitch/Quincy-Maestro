import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-platinum/10 px-6 py-8 text-sm text-platinum/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p>© {new Date().getFullYear()} Quincy Maestro AI</p>
        <div className="flex items-center gap-6">
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/tribute">Quincy Jones Tribute</Link>
        </div>
      </div>
    </footer>
  );
}
