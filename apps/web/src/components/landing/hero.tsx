"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function LandingHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50"
            >
              <Sparkles className="w-4 h-4 text-[#009de0]" />
              <span className="text-sm font-medium text-[#009de0]">
                AI-Powered Lead Generation
              </span>
            </motion.div>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="bg-gradient-to-r from-[#009de0] via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                AI Prepares.
              </span>
              <br />
              <span className="text-foreground">You Approve.</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Leads Convert.
              </span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-center text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            The only AI lead generation system built for owner-operators who want automation WITHOUT
            losing control. Discover qualified leads in 24 hours, personalize outreach in your own
            voice, and never send an email without your approval.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.05, translateY: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-[#009de0] to-blue-600 text-white font-semibold flex items-center gap-2 hover:shadow-lg transition-shadow"
              >
                Start Free (€297 LTD)
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <button className="px-8 py-3 rounded-lg border-2 border-[#009de0] text-[#009de0] font-semibold hover:bg-blue-50 transition-colors">
              Watch Demo
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={itemVariants}
            className="pt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>7-day free trial</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>Lifetime access included</span>
            </div>
          </motion.div>

          {/* Hero Graphic */}
          <motion.div
            variants={itemVariants}
            className="relative mt-16 h-96 rounded-2xl bg-gradient-to-b from-blue-100 to-cyan-50 border border-blue-200 overflow-hidden"
          >
            {/* Animated background elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute inset-0 opacity-10"
            >
              <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-[#009de0]"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-blue-500"></div>
            </motion.div>

            {/* Content placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p className="text-lg font-medium">Dashboard Preview</p>
                <p className="text-sm">Coming Soon</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

