'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Loader2 } from "lucide-react";
import { useState } from "react";
import { subscribeNewsletter } from "@/app/actions/newsletter";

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
    <section className="py-20 lg:py-28 bg-brand-cream">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-brand-red-dark rounded-3xl p-6 sm:p-12 lg:p-16 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-white rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white rounded-full"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center space-y-6">
              <div className="w-16 h-16 mx-auto bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-white">
                Subscribe to Our Newsletter
              </h2>

              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                Get the latest updates on our projects, success stories, and ways
                you can make a difference. Join our community today!
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} aria-busy={loading} className="max-w-xl mx-auto">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    id="newsletter-email"
                    autoComplete="email"
                    aria-describedby="newsletter-privacy newsletter-status"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 bg-white border-none h-14 px-6 text-brand-navy placeholder:text-brand-blue"
                  />
                  <Button
                    type="submit"
                    disabled={loading}
                    className="bg-brand-navy text-white hover:bg-brand-navy/90 h-14 px-8 whitespace-nowrap"
                  >
                    {loading ? <><Loader2 aria-hidden="true" className="w-5 h-5 mr-2 animate-spin" />Subscribing...</> : 'Subscribe Now'}
                  </Button>
                </div>
                <p id="newsletter-status" role="status" aria-live="polite" className="text-white font-medium mt-4">{status?.message}</p>
                <p id="newsletter-privacy" className="text-sm text-white/90 mt-4">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
