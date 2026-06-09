"use client";

import { useEffect, useRef, useState } from "react";

type FormState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; message: string }
  | { status: "duplicate" }
  | { status: "error"; message: string };

export default function Home() {
  const [count, setCount] = useState<number | null>(null);
  const [form, setForm] = useState<FormState>({ status: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/count", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCount(d.count ?? 0))
      .catch(() => setCount(0));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = inputRef.current?.value.trim() ?? "";
    if (!email) return;

    setForm({ status: "loading" });

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setForm({ status: "error", message: data.error ?? "Something went wrong." });
        return;
      }

      if (data.created) {
        setCount(data.count);
        setForm({ status: "success", message: "You're on the list. Stand by for launch." });
        if (inputRef.current) inputRef.current.value = "";
        // Safety net: re-fetch authoritative count in case POST response was stale
        fetch("/api/count", { cache: "no-store" })
          .then((r) => r.json())
          .then((d) => setCount(d.count ?? 0))
          .catch(() => {/* non-critical */});
      } else {
        setForm({ status: "duplicate" });
      }
    } catch {
      setForm({ status: "error", message: "Network error. Please try again." });
    }
  }

  const counterDisplay =
    count === null
      ? "———"
      : count.toString().padStart(4, "0");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">

      {/* Thin gold horizon rule at top of content area */}
      <div className="w-full max-w-xl mb-12">
        <div className="h-px bg-[var(--gold-500)] opacity-40" />
      </div>

      <main className="w-full max-w-xl flex flex-col gap-10">

        {/* Hero */}
        <header className="flex flex-col gap-4">
          <p className="text-xs tracking-[0.25em] uppercase text-[var(--gold-500)] font-mono">
            Early Access
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-[var(--text-100)]">
            Star&nbsp;Copter
          </h1>
          <p className="text-base text-[var(--text-300)] leading-relaxed max-w-sm">
            A helicopter game built for precision. Enter your email to get early
            access when we launch.
          </p>
        </header>

        {/* Email form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3"
          aria-label="Email signup form"
        >
          <input
            ref={inputRef}
            type="email"
            name="email"
            placeholder="pilot@example.com"
            required
            disabled={form.status === "loading" || form.status === "success"}
            className="
              flex-1 rounded px-4 py-3
              bg-[var(--charcoal-700)] border border-[var(--charcoal-600)]
              text-[var(--text-100)] placeholder:text-[var(--text-500)]
              focus:outline-none focus:border-[var(--gold-500)]
              transition-colors
              disabled:opacity-50
            "
          />
          <button
            type="submit"
            disabled={form.status === "loading" || form.status === "success"}
            className="
              px-6 py-3 rounded font-semibold text-sm tracking-wide
              bg-[var(--gold-500)] text-[var(--charcoal-900)]
              hover:bg-[var(--gold-400)] active:bg-[var(--gold-300)]
              focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)] focus:ring-offset-2 focus:ring-offset-[var(--charcoal-800)]
              transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {form.status === "loading" ? "Enlisting…" : "Get Early Access"}
          </button>
        </form>

        {/* Form feedback */}
        {form.status === "success" && (
          <p className="text-sm text-[var(--gold-400)] flex items-center gap-2">
            <span aria-hidden>✓</span>
            {form.message}
          </p>
        )}
        {form.status === "duplicate" && (
          <p className="text-sm text-[var(--text-300)]">
            You&apos;re already on the list — we&apos;ll be in touch.
          </p>
        )}
        {form.status === "error" && (
          <p className="text-sm text-[var(--text-500)]">
            {form.message}
          </p>
        )}

        {/* Pilots enlisted counter */}
        <div className="flex flex-col gap-1 pt-4 border-t border-[var(--charcoal-600)]">
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--text-500)] font-mono">
            Pilots Enlisted
          </p>
          <p
            className="text-5xl font-mono font-bold text-[var(--gold-500)] tabular-nums tracking-wider"
            aria-live="polite"
            aria-label={`${count ?? 0} pilots enlisted`}
          >
            {counterDisplay}
          </p>
        </div>

      </main>

      {/* Bottom rule */}
      <div className="w-full max-w-xl mt-12">
        <div className="h-px bg-[var(--gold-500)] opacity-40" />
      </div>

    </div>
  );
}
