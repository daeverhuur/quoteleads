"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

export default function SequencesPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-foreground mb-2">Email Sequences</h1>
        <p className="text-lg text-muted-foreground">
          Create and manage automated outreach campaigns
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center">
                <Zap className="w-8 h-8 text-orange-600" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">No sequences yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Create an email sequence to define your cold outreach, follow-up, and nurture campaigns.
            </p>
            <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
              Create Sequence
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

