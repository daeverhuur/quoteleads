"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Clock, Zap } from "lucide-react";

export default function LandingPricing() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
              Simple Pricing
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Free for 7 days. Then a one-time payment. That's it. No monthly surprises.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-12"
        >
          {/* Free Tier */}
          <motion.div whileHover={{ translateY: -4 }} className="h-full">
            <Card className="h-full p-8 border-blue-200 hover:shadow-lg transition-shadow">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Free Trial</h3>
                  <p className="text-sm text-muted-foreground mt-1">7 days to test</p>
                </div>

                <div>
                  <div className="text-4xl font-bold text-foreground">
                    €0
                    <span className="text-lg font-normal text-muted-foreground">/7 days</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">Then upgrade or close account</p>
                </div>

                <ul className="space-y-3">
                  {[
                    "5 leads total",
                    "1 email sequence (3 steps)",
                    "No Rentman integration",
                    "Manual email upload only",
                    "\"Powered by QuoteLeads\" watermark",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <Zap className="w-4 h-4 text-[#009de0] mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/signup" className="w-full">
                  <Button variant="outline" className="w-full">
                    Start Free
                  </Button>
                </Link>

                <p className="text-xs text-muted-foreground text-center">
                  No credit card required
                </p>
              </div>
            </Card>
          </motion.div>

          {/* LTD Tier */}
          <motion.div whileHover={{ translateY: -4 }} className="h-full">
            <Card className="h-full p-8 border-[#009de0] bg-gradient-to-br from-blue-50 to-cyan-50 hover:shadow-2xl transition-shadow relative overflow-hidden">
              {/* "Most Popular" Badge */}
              <motion.div
                animate={{ rotate: -3 }}
                className="absolute -top-4 -right-4 bg-gradient-to-r from-[#009de0] to-blue-600 text-white px-6 py-2 rounded-full text-xs font-bold"
              >
                BEST VALUE
              </motion.div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Lifetime Deal</h3>
                  <p className="text-sm text-muted-foreground mt-1">One-time payment, forever access</p>
                </div>

                <div>
                  <div className="text-5xl font-bold bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
                    €297
                    <span className="text-lg font-normal text-muted-foreground">/once</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">17-month ROI vs competitors</p>
                </div>

                <ul className="space-y-3">
                  {[
                    "500 leads/month discovery",
                    "Unlimited email sequences",
                    "50 emails/day sending limit",
                    "Full Rentman integration",
                    "Email voice learning (Gmail/Outlook)",
                    "AI lead scoring",
                    "No watermark",
                    "Lifetime access to all v2+ features",
                    "Feature request voting access",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/signup">
                  <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white">
                    Start Your LTD Journey
                  </Button>
                </Link>

                <div className="space-y-2 pt-4 border-t border-blue-200">
                  <p className="text-xs text-muted-foreground text-center">
                    ⏳ First 100 customers get founding member status
                  </p>
                  <p className="text-xs text-muted-foreground text-center">
                    📋 30-day money-back guarantee
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-blue-50 rounded-2xl p-8 border border-blue-200"
        >
          <h4 className="text-xl font-bold text-foreground mb-6">Pricing FAQ</h4>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="font-semibold text-foreground mb-2">Why one-time LTD?</p>
              <p className="text-sm text-muted-foreground">
                You own it forever. No monthly fees eating into profits. All future features included for free.
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">What happens after 7 days?</p>
              <p className="text-sm text-muted-foreground">
                Choose: upgrade to LTD for €297, or your free account closes. Your data deletes after 30 days.
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Can I upgrade later?</p>
              <p className="text-sm text-muted-foreground">
                Yes! Test free, then upgrade anytime. Free trial data transfers to your LTD account.
              </p>
            </div>
            <div>
              <p className="font-semibold text-foreground mb-2">Is there a subscription option?</p>
              <p className="text-sm text-muted-foreground">
                Not in v1. LTD model only for now. Monthly plans coming in v2+ (€49/mo equivalent).
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

