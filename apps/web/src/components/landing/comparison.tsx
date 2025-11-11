"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

const competitors = [
  {
    name: "Apollo.io",
    price: "$49-99/mo",
    approval: false,
    rentman: false,
    ltd: false,
    voice: false,
  },
  {
    name: "Instantly.ai",
    price: "$37/mo",
    approval: false,
    rentman: false,
    ltd: false,
    voice: false,
  },
  {
    name: "Smartlead.ai",
    price: "$39/mo",
    approval: false,
    rentman: false,
    ltd: false,
    voice: false,
  },
  {
    name: "Reply.io",
    price: "$60-100/mo",
    approval: false,
    rentman: false,
    ltd: false,
    voice: false,
  },
];

const features = [
  { name: "AI Approval Queue", key: "approval" },
  { name: "Rentman Integration", key: "rentman" },
  { name: "Lifetime Deal (One-Time)", key: "ltd" },
  { name: "Email Voice Learning", key: "voice" },
];

export default function LandingComparison() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Why QuoteLeads is</span>
            <br />
            <span className="bg-gradient-to-r from-[#009de0] to-blue-600 bg-clip-text text-transparent">
              Different
            </span>
          </h2>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-x-auto rounded-2xl border border-blue-200 bg-white"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-blue-200 bg-gradient-to-r from-blue-50 to-cyan-50">
                <th className="px-6 py-4 text-left font-semibold text-foreground">Feature</th>
                {competitors.map((c) => (
                  <th key={c.name} className="px-6 py-4 text-center font-semibold text-foreground">
                    <div className="text-sm">{c.name}</div>
                    <div className="text-xs text-muted-foreground font-normal">{c.price}</div>
                  </th>
                ))}
                <th className="px-6 py-4 text-center font-semibold text-white bg-gradient-to-r from-[#009de0] to-blue-600 rounded-tr-lg">
                  <div>QuoteLeads</div>
                  <div className="text-xs font-normal">€297 LTD</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr
                  key={feature.key}
                  className={`border-b border-blue-100 ${idx % 2 === 0 ? "bg-white" : "bg-blue-50/50"}`}
                >
                  <td className="px-6 py-4 font-medium text-foreground">{feature.name}</td>
                  {competitors.map((c) => (
                    <td
                      key={`${c.name}-${feature.key}`}
                      className="px-6 py-4 text-center"
                    >
                      {c[feature.key as keyof typeof c] ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-300 mx-auto" />
                      )}
                    </td>
                  ))}
                  <td className="px-6 py-4 text-center bg-blue-50">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Key Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          <motion.div
            whileHover={{ translateX: 4 }}
            className="p-6 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200"
          >
            <h4 className="font-semibold text-foreground mb-2">Built for Rental/Event Businesses</h4>
            <p className="text-muted-foreground text-sm">
              Only tool with Rentman integration. Designed specifically for project-based, contract-heavy businesses.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ translateX: 4 }}
            className="p-6 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200"
          >
            <h4 className="font-semibold text-foreground mb-2">Lifetime Deal Model</h4>
            <p className="text-muted-foreground text-sm">
              €297 one-time. No monthly subscriptions. Early adopters get all v2+ features included forever.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ translateX: 4 }}
            className="p-6 rounded-xl bg-gradient-to-br from-orange-50 to-yellow-50 border border-orange-200"
          >
            <h4 className="font-semibold text-foreground mb-2">"AI Prepares, You Approve" Philosophy</h4>
            <p className="text-muted-foreground text-sm">
              Every single email waits for your approval. No surprises. No sending emails without permission.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ translateX: 4 }}
            className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200"
          >
            <h4 className="font-semibold text-foreground mb-2">Email Voice Learning</h4>
            <p className="text-muted-foreground text-sm">
              Connect Gmail/Outlook or upload emails. AI learns your style, writes in YOUR voice, not generic templates.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

