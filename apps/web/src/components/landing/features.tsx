"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Zap,
  Lock,
  Sparkles,
  BarChart3,
  MessageSquare,
  Calendar,
  CheckCircle2,
  Settings,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Lead Discovery",
    description:
      "Discover 50-100+ qualified leads matching your ideal customer profile in 1-2 minutes. AI analyzes your existing customers to find the perfect matches.",
  },
  {
    icon: MessageSquare,
    title: "Learn Your Voice",
    description:
      "Connect Gmail or Outlook to analyze your actual sent emails. AI learns your writing style, tone, and closes—writes emails that sound like you, not a bot.",
  },
  {
    icon: Lock,
    title: "Approval Before Send",
    description:
      "Every email prepared by AI awaits your explicit approval. Review, edit, approve, or reject. Complete control, zero risk of automated mistakes.",
  },
  {
    icon: BarChart3,
    title: "Smart Lead Scoring",
    description:
      "AI ranks leads by similarity to your best customers (highest revenue, repeat business). Focus on prospects most likely to convert long-term.",
  },
  {
    icon: Calendar,
    title: "Email Sequences",
    description:
      "Build follow-up campaigns that respect your limits. 50 emails/day, intelligent scheduling. Watch responses roll in without manual follow-ups.",
  },
  {
    icon: Settings,
    title: "Rentman Integration",
    description:
      "Sync your Rentman customers directly. AI analyzes projects, pricing, and client patterns to suggest new leads from your CRM data.",
  },
];

export default function LandingFeatures() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="text-foreground">to Scale Faster</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Combine AI automation with human judgment. All the tools to discover, engage, and convert
            qualified leads—without losing your personal touch.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <motion.div
                  whileHover={{ translateY: -4, boxShadow: "0 20px 25px -5px rgba(0, 157, 224, 0.1)" }}
                  className="h-full p-6 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 hover:from-blue-100 hover:to-cyan-100 transition-all duration-300 cursor-default"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#009de0] to-blue-600 flex items-center justify-center mb-4"
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </motion.div>

                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">
            🎯 See your "wow moment" where AI writes an email that sounds exactly like you
          </p>
        </motion.div>
      </div>
    </section>
  );
}

