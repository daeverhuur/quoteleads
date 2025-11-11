"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb } from "lucide-react";

export default function FeedbackPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <Lightbulb className="w-6 h-6 text-yellow-500" />
          <h1 className="text-4xl font-bold text-foreground">Feedback & Roadmap</h1>
        </div>
        <p className="text-lg text-muted-foreground ml-9">
          Shape QuoteLeads' future with your feature requests
        </p>
      </motion.div>

      {/* LTD Benefit */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200"
      >
        <h3 className="font-semibold text-foreground mb-2">💎 LTD Member Exclusive</h3>
        <p className="text-sm text-muted-foreground">
          As a QuoteLeads Lifetime Deal customer, your feature requests are prioritized. Vote on proposed features and help us build what matters most to you.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Submit Feature Request</CardTitle>
            <CardDescription>Have an idea? Let us know!</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground">Feature Title</label>
                <input
                  type="text"
                  placeholder="e.g., Integration with HubSpot CRM"
                  className="w-full mt-2 px-4 py-2 rounded-lg border border-input bg-background"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Description</label>
                <textarea
                  placeholder="Describe your feature request and why it matters..."
                  rows={4}
                  className="w-full mt-2 px-4 py-2 rounded-lg border border-input bg-background"
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
                Submit Request
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Public Roadmap Preview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Public Roadmap</CardTitle>
            <CardDescription>Features planned, in progress, and shipped</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">Roadmap coming soon! Visit the public page to vote on features.</p>
              <Button variant="outline">
                View Public Roadmap
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

