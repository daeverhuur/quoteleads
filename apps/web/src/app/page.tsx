import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, Lock, Rocket, BarChart3, MessageSquare, Calendar } from "lucide-react";
import LandingHero from "@/components/landing/hero";
import LandingFeatures from "@/components/landing/features";
import LandingComparison from "@/components/landing/comparison";
import LandingPricing from "@/components/landing/pricing";
import LandingFAQ from "@/components/landing/faq";
import LandingFooter from "@/components/landing/footer";

export const metadata: Metadata = {
  title: "QuoteLeads - AI Lead Generation for Business Owners",
  description:
    "The only AI lead generation system built for owner-operators who want automation WITHOUT losing control. AI Prepares. You Approve. Leads Convert.",
  keywords: [
    "AI lead generation",
    "email automation",
    "Rentman integration",
    "lead discovery",
    "sales automation",
    "business owner tools",
  ],
  openGraph: {
    title: "QuoteLeads - AI Lead Generation",
    description: "AI Prepares. You Approve. Leads Convert.",
    type: "website",
    locale: "en_US",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#009de0] to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">QL</span>
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
              QuoteLeads
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/signin" className="text-foreground hover:text-[#009de0] font-medium">
              Sign In
            </Link>
            <Link href="/signup">
              <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white">
                Start Free
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <LandingHero />
      <LandingFeatures />
      <LandingComparison />
      <LandingPricing />
      <LandingFAQ />
      <LandingFooter />
    </main>
  );
}
