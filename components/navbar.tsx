"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { LogoPlaceholder } from "@/components/logo-placeholder";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-40 border-b border-platinum/15 bg-black/35 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/">
          <LogoPlaceholder />
        </Link>

        <nav className="hidden gap-8 text-sm text-platinum/80 md:flex">
          <Link href="#features">Features</Link>
          <Link href="#pricing">Pricing</Link>
          <Link href="/tribute">Tribute</Link>
          <Link href="/dashboard">DJ Portal</Link>
        </nav>

        <div className="flex items-center gap-3">
          {!session ? (
            <>
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button>Create Account</Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Button
                variant="primary"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="min-w-[110px]"
              >
                Sign Out
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
