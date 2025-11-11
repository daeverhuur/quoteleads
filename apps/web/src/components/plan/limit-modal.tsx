"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

interface LimitModalProps {
  isOpen: boolean;
  limitType: string;
  currentUsage: number;
  limit: number;
  message: string;
  plan: "free" | "ltd";
  onClose: () => void;
}

export function LimitModal({
  isOpen,
  limitType,
  currentUsage,
  limit,
  message,
  plan,
  onClose,
}: LimitModalProps) {
  if (!isOpen) return null;

  const getLimitLabel = (type: string) => {
    const labels: Record<string, string> = {
      maxEmailsPerDay: "Daily Email Limit",
      maxLeadsPerMonth: "Monthly Leads Limit",
      maxSequences: "Sequences Limit",
      maxIntegrations: "Integrations Limit",
    };
    return labels[type] || "Feature Limit";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <Card>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg text-amber-900">
                      You've Hit Your Limit
                    </CardTitle>
                    <CardDescription className="text-amber-800">
                      {getLimitLabel(limitType)}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Current Status */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current Usage</span>
                    <span className="font-semibold text-foreground">
                      {currentUsage} / {limit}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-amber-400 to-red-500 h-2 rounded-full"
                      style={{ width: `${Math.min((currentUsage / limit) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Message */}
                <p className="text-sm text-muted-foreground">{message}</p>

                {/* Benefits */}
                {plan === "free" && (
                  <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 space-y-2">
                    <p className="font-semibold text-sm text-blue-900">
                      Upgrade to Lifetime Deal
                    </p>
                    <ul className="text-xs text-blue-800 space-y-1">
                      <li>✓ 50 emails/day (vs 5)</li>
                      <li>✓ 500 leads/month (vs 100)</li>
                      <li>✓ 10 sequences (vs 1)</li>
                      <li>✓ Priority support</li>
                      <li>✓ Data export</li>
                    </ul>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Close
                  </Button>

                  {plan === "free" && (
                    <Link href="/checkout" className="flex-1">
                      <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white">
                        <Zap className="w-4 h-4 mr-2" />
                        Upgrade Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

