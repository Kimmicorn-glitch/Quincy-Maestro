"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  async function handleCredentials(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Signing in...");

    const response = await signIn("credentials", {
      redirect: false,
      email,
      password
    });

    if (response?.ok) {
      router.push("/dashboard");
      return;
    }

    setStatus("Invalid credentials.");
  }

  async function handleEmailLink() {
    if (!email) {
      setStatus("Enter email first.");
      return;
    }

    const response = await signIn("email", { email, redirect: false });
    setStatus(response?.ok ? "Magic link sent." : "Unable to send magic link.");
  }

  return (
    <section className="mx-auto flex max-w-md px-6 py-16">
      <div className="glass w-full rounded-2xl p-7">
        <h1 className="font-display text-4xl">Sign In</h1>

        <form className="mt-6 space-y-4" onSubmit={handleCredentials}>
          <input
            className="field"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="field"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button className="w-full" type="submit">
            Sign In with Password
          </Button>
        </form>

        <div className="mt-4 space-y-3">
          <Button className="w-full" variant="ghost" onClick={() => signIn("google", { callbackUrl: "/dashboard" })}>
            Continue with Google
          </Button>
          <Button className="w-full" variant="ghost" onClick={handleEmailLink}>
            Continue with Email Link
          </Button>
        </div>

        <p className="mt-4 text-sm text-platinum/65">{status}</p>
        <p className="mt-5 text-sm text-platinum/65">
          New here? <Link href="/register" className="text-gold">Create an account</Link>
        </p>
      </div>
    </section>
  );
}
