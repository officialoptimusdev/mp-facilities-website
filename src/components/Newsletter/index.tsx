"use client";

import React, { useState } from "react";
import { Mail, Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@src/components/ui/input";
import { toast } from "sonner";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubscribed(true);
        toast.success(data.message || "Thank you for subscribing to MP Facilities Ltd!");
        setEmail("");
      } else {
        toast.error(data.message || "Subscription failed. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (subscribed) {
    return (
      <div className="mx-auto w-full max-w-2xl rounded-3xl border border-[#BFD1FF] bg-[#f3f7ff] p-8 text-center shadow-lg">
        <div className="mb-3 inline-flex items-center justify-center rounded-full bg-[#0f57fb]/15 p-3 text-[#0f57fb]">
          <CheckCircle2 className="size-8" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#21252f]">
          You&apos;re subscribed!
        </h3>
        <p className="mt-1 text-sm text-[#484c50]">
          Thank you for subscribing. Watch your inbox for preventive maintenance tips and engineering updates from MP Facilities Ltd.
        </p>
      </div>
    );
  }

  return (
    <section className="relative isolate mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-[#BFD1FF]/60 bg-white shadow-xl">
      <div className="pointer-events-none absolute -left-20 -top-20 size-60 rounded-full bg-[#0f57fb]/10 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 size-60 rounded-full bg-[#243673]/10 blur-[90px]" />

      <div className="relative z-10 flex flex-col items-center justify-between gap-8 p-8 md:flex-row md:p-12">
        <div className="flex-1 space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#f3f7ff] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f57fb]">
            <Mail className="size-3.5" />
            <span>Newsletter</span>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#21252f] md:text-3xl">
            Stay Ahead with{" "}
            <span className="text-[#0f57fb]">Facility Engineering Insights</span>
          </h2>
          <p className="max-w-md text-sm text-[#484c50]">
            Receive preventive maintenance checklists for diesel generators, commercial HVAC systems, and corporate fleets across Nigeria.
          </p>
        </div>

        <div className="w-full min-w-[280px] max-w-md md:w-auto">
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <Input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="h-12 rounded-xl border border-[#D4E0F5] bg-[#FBFCFF] px-4 text-sm text-[#21252f]"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0f57fb] px-6 text-sm font-semibold text-white shadow-md shadow-[#0f57fb]/20 transition-all hover:bg-[#0b46d4] active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Sparkles className="size-4" />
                  <span>Subscribe</span>
                </>
              )}
            </button>
            <p className="text-center text-xs text-[#484c50]">
              No spam. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

