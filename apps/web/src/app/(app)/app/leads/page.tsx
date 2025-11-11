"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Inbox } from "lucide-react";

export default function LeadsPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-foreground mb-2">Leads</h1>
        <p className="text-lg text-muted-foreground">
          Manage and track all your discovered leads
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                <Inbox className="w-8 h-8 text-[#009de0]" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-2">No leads yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start by discovering leads using the lead discovery tool. Your AI will find prospects matching your ideal customer profile.
            </p>
            <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
              Discover Leads
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

