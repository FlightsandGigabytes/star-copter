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
        setForm({ status: "success", message: "You're on the trail. We'll holler when we launch." });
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

      {/* Framed signup card — echoes the Trail Blazed game canvas: a gold
          border ringed by a warm gold/ember glow, set over the dusk sky. */}
      <main
        className="
          w-full max-w-xl flex flex-col gap-10
          rounded-lg p-8 sm:p-10
          bg-[var(--card-bg)] backdrop-blur-sm
          border-[3px] border-[var(--gold-500)]
          shadow-[0_0_40px_rgba(255,215,0,0.30),0_0_80px_rgba(255,100,0,0.12)]
        "
      >

        {/* Sunset horizon rule — the game's drawSky gradient (blue → peach → sand) */}
        <div className="h-[3px] w-full rounded-full bg-gradient-to-r from-[var(--sky-600)] via-[var(--horizon-peach)] to-[var(--horizon-sand)]" />

        {/* Hero */}
        <header className="flex flex-col gap-4">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold-500)]">
            Coming Soon · Early Access
          </p>
          <h1
            className="text-5xl sm:text-6xl font-bold leading-[0.95] tracking-tight text-[var(--gold-500)]"
            style={{ textShadow: "2px 2px 0 var(--gold-shadow), 0 0 18px rgba(255,215,0,0.45)" }}
          >
            TRAIL
            <br />
            BLAZED
          </h1>
          <p className="text-base text-[var(--text-parchment)] leading-relaxed max-w-sm">
            A pixel-art trek across the 1848 frontier. Collect gold, outrun
            raiders, and blaze your own trail. Drop your email to ride out the
            day we launch.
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
            placeholder="pioneer@example.com"
            required
            disabled={form.status === "loading" || form.status === "success"}
            className="
              flex-1 rounded px-4 py-3
              bg-[var(--night-950)] border border-[var(--dirt-500)]
              text-[var(--text-cream)] placeholder:text-[var(--text-muted)]
              focus:outline-none focus:border-[var(--gold-500)]
              transition-colors
              disabled:opacity-50
            "
          />
          <button
            type="submit"
            disabled={form.status === "loading" || form.status === "success"}
            className="
              px-6 py-3 rounded font-bold text-sm tracking-wide
              bg-[var(--gold-500)] text-[var(--night-950)]
              hover:bg-[var(--gold-600)] active:bg-[var(--gold-700)]
              focus:outline-none focus:ring-2 focus:ring-[var(--gold-500)] focus:ring-offset-2 focus:ring-offset-[var(--ui-dark)]
              transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {form.status === "loading" ? "Hitching up…" : "Join the Wagon Train"}
          </button>
        </form>

        {/* Form feedback */}
        {form.status === "success" && (
          <p className="text-sm text-[var(--gold-500)] flex items-center gap-2">
            <span aria-hidden>★</span>
            {form.message}
          </p>
        )}
        {form.status === "duplicate" && (
          <p className="text-sm text-[var(--text-parchment)]">
            You&apos;re already on the trail — we&apos;ll be in touch.
          </p>
        )}
        {form.status === "error" && (
          <p className="text-sm text-[var(--ember-500)]">
            {form.message}
          </p>
        )}

        {/* Trailblazers enlisted counter */}
        <div className="flex flex-col gap-1 pt-4 border-t border-[var(--grass-700)]">
          <p className="text-xs tracking-[0.2em] uppercase text-[var(--text-muted)]">
            Trailblazers Enlisted
          </p>
          <p
            className="text-5xl font-bold text-[var(--gold-500)] tabular-nums tracking-wider"
            style={{ textShadow: "0 0 14px rgba(255,215,0,0.35)" }}
            aria-live="polite"
            aria-label={`${count ?? 0} trailblazers enlisted`}
          >
            {counterDisplay}
          </p>
        </div>

      </main>

      {/* Prairie ground line under the card (grass → trail dirt) */}
      <div className="w-full max-w-xl mt-8 h-1 rounded-full bg-gradient-to-r from-[var(--grass-700)] via-[var(--grass-500)] to-[var(--dirt-500)] opacity-70" />

    </div>
  );
}
