"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How does the 'AI Prepares, Human Approves' system work?",
    answer:
      "AI discovers leads, learns your email writing style, and prepares personalized emails. All drafts go to your approval queue. You review each email and decide: approve it, edit & approve, or reject. Only approved emails are sent. No automation without permission.",
  },
  {
    question: "How does the Rentman integration work?",
    answer:
      "Connect your Rentman account via OAuth. We sync your customers and analyze their industries, locations, and project history. AI uses this data to find similar leads that match your best customers. Updates automatically weekly.",
  },
  {
    question: "Can I really connect Gmail/Outlook? Is it safe?",
    answer:
      "Yes, it's safe. We only request read-only access to your SENT emails folder. We never access your inbox, drafts, or send emails on your behalf. Email samples are encrypted and auto-deleted after 90 days. You can revoke access anytime.",
  },
  {
    question: "What happens to my data if I don't upgrade after the 7-day trial?",
    answer:
      "Your free account is deleted automatically after 7 days. All data (leads, email samples) is permanently removed within 30 days. If you upgrade to LTD during the trial, your data is preserved.",
  },
  {
    question: "How many leads will I get per month?",
    answer:
      "With LTD, up to 500 leads/month using our discovery algorithm. Actual number depends on your criteria (industry, location, company size). Most users discover 50-100 quality leads per search in 1-2 minutes.",
  },
  {
    question: "Can I use this for B2B SaaS or is it only for Rentman users?",
    answer:
      "You can use it for any industry! Rentman integration is optional (it's just a data source for pattern matching). Most users manually set criteria or upload existing customer lists. Works for SaaS, services, consulting, retail, etc.",
  },
  {
    question: "What's included in the 'founding member' benefit?",
    answer:
      "First 100 LTD buyers get founding member status. You can submit unlimited feature requests, vote on roadmap priorities, and get recognition on our community forum. Plus, all v2+ features are included free.",
  },
  {
    question: "Is there a team/multi-seat version?",
    answer:
      "Not in v1. Currently single-seat only. Multi-seat and team collaboration planned for v3+. LTD buyers will get team seats included when we launch that feature.",
  },
];

export default function LandingFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50 to-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Frequently Asked</span>
            <br />
            <span className="bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="border border-blue-200 rounded-lg bg-white hover:border-[#009de0] transition-colors overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-blue-50 transition-colors"
              >
                <span className="font-semibold text-foreground text-left">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIdx === idx ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-[#009de0] flex-shrink-0 ml-2" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-blue-200 bg-blue-50"
                  >
                    <p className="px-6 py-4 text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Still have questions? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 text-center"
        >
          <p className="text-foreground font-semibold mb-2">Still have questions?</p>
          <p className="text-muted-foreground text-sm">
            Email us at{" "}
            <a href="mailto:support@quoteleads.ai" className="text-[#009de0] hover:text-blue-700 font-medium">
              support@quoteleads.ai
            </a>{" "}
            or book a quick 15-min chat.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

