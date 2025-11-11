"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock, CheckCircle2 } from "lucide-react";
import { ApprovalQueueItem } from "@/components/approval-queue-item";

interface Draft {
  id: string;
  subject: string;
  body: string;
  ai_confidence: number;
  status: "pending" | "approved" | "rejected";
  leads?: {
    company_name: string;
    contact_name?: string;
    email: string;
    industry?: string;
    location?: string;
    score?: number;
  };
}

export default function ApprovalsPage() {
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDrafts();
  }, []);

  const fetchDrafts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/drafts?status=pending");
      if (!res.ok) throw new Error("Failed to fetch drafts");
      const data = await res.json();
      setDrafts(data.drafts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (draftId: string, editedBody?: string) => {
    try {
      const res = await fetch("/api/drafts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          draft_id: draftId,
          status: "approved",
          edited_body: editedBody,
        }),
      });
      if (!res.ok) throw new Error("Failed to approve draft");
      // Remove from list
      setDrafts(drafts.filter((d) => d.id !== draftId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const handleReject = async (draftId: string) => {
    try {
      const res = await fetch("/api/drafts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          draft_id: draftId,
          status: "rejected",
        }),
      });
      if (!res.ok) throw new Error("Failed to reject draft");
      // Remove from list
      setDrafts(drafts.filter((d) => d.id !== draftId));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    }
  };

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-2">
          <Lock className="w-6 h-6 text-[#009de0]" />
          <h1 className="text-4xl font-bold text-foreground">Approval Queue</h1>
          {drafts.length > 0 && (
            <span className="ml-auto bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
              {drafts.length} pending
            </span>
          )}
        </div>
        <p className="text-lg text-muted-foreground ml-9">
          Review and approve AI-generated emails before they're sent
        </p>
      </motion.div>

      {/* Key Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-foreground">AI Prepares. You Approve. Leads Convert.</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Every email is prepared by AI in your writing style, but NOTHING gets sent without your explicit approval. This is what makes QuoteLeads different.
            </p>
          </div>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
        >
          {error}
        </motion.div>
      )}

      {loading ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
          <div className="inline-block animate-spin">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-[#009de0] rounded-full"></div>
          </div>
          <p className="text-muted-foreground mt-4">Loading drafts...</p>
        </motion.div>
      ) : drafts.length === 0 ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="pt-12 pb-12 text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <ArrowRight className="w-8 h-8 text-[#009de0]" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No pending approvals</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Once you discover leads and generate email campaigns, AI-prepared drafts will appear here for your review and approval.
              </p>
              <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
                Discover Leads & Create Campaigns
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {drafts.map((draft) => (
            <ApprovalQueueItem
              key={draft.id}
              draft={draft}
              onApprove={handleApprove}
              onReject={handleReject}
            />
          ))}
        </motion.div>
      )}

      {/* How It Works */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>How the Approval Queue Works</CardTitle>
            <CardDescription>The QuoteLeads approval workflow</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  step: 1,
                  title: "AI Discovers & Generates",
                  description: "AI finds matching leads and writes personalized emails in your style",
                },
                {
                  step: 2,
                  title: "Drafts Appear Here",
                  description: "All generated emails appear in this queue awaiting your review",
                },
                {
                  step: 3,
                  title: "You Review & Decide",
                  description: "Approve, edit & approve, or reject. Full control is yours",
                },
                {
                  step: 4,
                  title: "Approved Emails Send",
                  description: "Only approved emails are scheduled for sending (never automatic)",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ translateX: 4 }}
                  className="p-4 rounded-lg bg-blue-50 border border-blue-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#009de0] text-white flex items-center justify-center font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

