"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Lock, Sparkles } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const priceId = process.env.NEXT_PUBLIC_STRIPE_PRICE_ID || "";
  const redirectTo = searchParams.get("redirectTo") || "/app";

  useEffect(() => {
    // Check if returning from successful payment
    const status = searchParams.get("status");
    if (status === "success") {
      router.push("/app?upgraded=true");
    } else if (status === "cancel") {
      setError("Payment cancelled. Your free trial continues.");
    }
  }, [searchParams, router]);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      // Create checkout session
      const response = await fetch("/api/checkout/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId,
          redirectUrl: `${window.location.origin}/checkout?status=success`,
          cancelUrl: `${window.location.origin}/checkout?status=cancel`,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create checkout session");
      }

      const { sessionId: checkoutSessionId } = await response.json();
      setSessionId(checkoutSessionId);

      // Redirect to Stripe checkout
      const stripe = await loadStripe(
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
      );
      if (!stripe) {
        throw new Error("Stripe failed to load");
      }

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: checkoutSessionId,
      });

      if (stripeError) {
        throw stripeError;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {/* Offer Details */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#009de0] to-blue-600 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-foreground">
                  Lifetime Deal
                </h1>
              </div>
              <p className="text-lg text-muted-foreground">
                Unlock unlimited lead discovery and email approvals forever
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-3">
              {[
                { icon: "🚀", text: "500 leads/month discovery" },
                { icon: "✉️", text: "Unlimited email sequences" },
                { icon: "📊", text: "50 emails/day sending limit" },
                { icon: "🔗", text: "Full Rentman integration" },
                { icon: "🎓", text: "Email voice learning" },
                { icon: "♾️", text: "All v2+ features included" },
                { icon: "💬", text: "Feature request voting" },
              ].map((benefit, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ translateX: 4 }}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <span className="text-2xl">{benefit.icon}</span>
                  <span className="text-foreground">{benefit.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#009de0]">€297</p>
                <p className="text-xs text-muted-foreground">one-time payment</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">17 months</p>
                <p className="text-xs text-muted-foreground">vs competitors</p>
              </div>
            </div>
          </motion.div>

          {/* Checkout Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle>Complete Your Upgrade</CardTitle>
                <CardDescription>Secure payment powered by Stripe</CardDescription>
              </CardHeader>

              <CardContent className="flex-1 space-y-6">
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Order Summary */}
                <div className="space-y-3 p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      QuoteLeads Lifetime Deal
                    </span>
                    <span className="font-semibold text-foreground">€297</span>
                  </div>
                  <div className="border-t border-border pt-3 flex items-center justify-between">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-[#009de0]">
                      €297
                    </span>
                  </div>
                </div>

                {/* Guarantees */}
                <div className="space-y-2">
                  {[
                    "✓ 30-day money-back guarantee",
                    "✓ Secure payment via Stripe",
                    "✓ Instant access to all features",
                  ].map((guarantee, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      <span className="text-muted-foreground">{guarantee}</span>
                    </div>
                  ))}
                </div>

                {/* Checkout Button */}
                <Button
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white h-12"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Upgrade Now - €297
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By clicking "Upgrade Now", you agree to our{" "}
                  <a href="#" className="text-[#009de0] hover:underline">
                    Terms of Service
                  </a>
                  .
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 p-6 rounded-lg bg-blue-50 border border-blue-200"
        >
          <h3 className="font-semibold text-foreground mb-3">
            First 100 Customers Get Special Perks
          </h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>✨ Founding member status in the community</li>
            <li>🗳️ Priority feature request voting</li>
            <li>💌 Monthly "built for you" updates</li>
            <li>🎁 Grandfathered into all future pricing tiers</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}

