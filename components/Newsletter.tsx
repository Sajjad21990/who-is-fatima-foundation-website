'use client'

import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { subscribeNewsletter } from "@/app/actions/newsletter";

/** Newsletter sign-up, styled for the dark footer. */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setStatus(null);
    setLoading(true);
    try {
      const result = await subscribeNewsletter(email);
      setStatus(result);
      if (result.success) {
        setEmail("");
      }
    } catch {
      setStatus({ success: false, message: "We could not subscribe you. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-busy={loading} className="max-w-sm">
      <label htmlFor="newsletter-email" className="font-semibold">Stay connected</label>
      <p id="newsletter-privacy" className="mt-2 text-sm text-white/75">
        Updates on our projects and ways you can help. Unsubscribe at any time.
      </p>
      <div className="mt-4 flex items-center gap-2 rounded-full border border-white/35 p-1 pl-5 focus-within:border-white">
        <Input
          id="newsletter-email"
          autoComplete="email"
          aria-describedby="newsletter-privacy newsletter-status"
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-10 flex-1 border-none bg-transparent px-0 text-base text-white shadow-none placeholder:text-white/60 focus-visible:ring-0"
        />
        <button
          type="submit"
          disabled={loading}
          aria-label={loading ? "Subscribing" : "Subscribe"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-oxblood transition-colors hover:bg-blush disabled:opacity-60"
        >
          {loading ? <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" /> : <ArrowRight aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>
      <p id="newsletter-status" role="status" aria-live="polite" className="mt-3 text-sm font-medium text-white">{status?.message}</p>
    </form>
  );
}
