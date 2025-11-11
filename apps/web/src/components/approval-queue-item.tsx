"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle, Edit2, Mail, Building2, MapPin } from "lucide-react";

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

interface ApprovalQueueItemProps {
  draft: Draft;
  onApprove: (draftId: string, editedBody?: string) => void;
  onReject: (draftId: string) => void;
}

export function ApprovalQueueItem({
  draft,
  onApprove,
  onReject,
}: ApprovalQueueItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedBody, setEditedBody] = useState(draft.body);
  const [isLoading, setIsLoading] = useState(false);

  const lead = draft.leads;
  const confidenceColor =
    draft.ai_confidence >= 80
      ? "text-green-600"
      : draft.ai_confidence >= 60
      ? "text-yellow-600"
      : "text-red-600";

  const handleApprove = async () => {
    setIsLoading(true);
    try {
      onApprove(draft.id, isEditing ? editedBody : undefined);
      setIsEditing(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReject = () => {
    onReject(draft.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ translateY: -2 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
        {/* Lead Info */}
        <CardHeader className="border-b border-blue-100 pb-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <CardTitle className="text-lg">{lead?.company_name}</CardTitle>
              {lead?.contact_name && (
                <CardDescription>{lead.contact_name}</CardDescription>
              )}
            </div>
            <div className={`text-sm font-bold ${confidenceColor}`}>
              {draft.ai_confidence}% AI Confidence
            </div>
          </div>

          <div className="space-y-2 text-sm">
            {lead?.email && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                {lead.email}
              </div>
            )}
            {lead?.industry && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 className="w-4 h-4" />
                {lead.industry}
              </div>
            )}
            {lead?.location && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                {lead.location}
              </div>
            )}
          </div>

          {lead?.score && (
            <div className="mt-3 p-2 rounded-lg bg-blue-50 border border-blue-200">
              <p className="text-sm">
                <span className="font-semibold text-[#009de0]">{lead.score}/100</span> match score
              </p>
            </div>
          )}
        </CardHeader>

        {/* Email Content */}
        <CardContent className="flex-1 pt-6 pb-4">
          <div className="space-y-4">
            {/* Subject Line */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Subject
              </label>
              <div className="mt-2 p-3 rounded-lg bg-muted text-foreground font-medium text-sm">
                {draft.subject}
              </div>
            </div>

            {/* Email Body */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground uppercase">
                Email Body
              </label>
              {isEditing ? (
                <textarea
                  value={editedBody}
                  onChange={(e) => setEditedBody(e.target.value)}
                  className="w-full mt-2 p-3 rounded-lg border border-input bg-background text-foreground font-mono text-sm h-48"
                />
              ) : (
                <div className="mt-2 p-3 rounded-lg bg-muted text-foreground text-sm whitespace-pre-wrap font-mono h-48 overflow-y-auto">
                  {draft.body}
                </div>
              )}
            </div>
          </div>
        </CardContent>

        {/* Actions */}
        <div className="border-t border-blue-100 pt-4 px-6 pb-6 space-y-3">
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              <Edit2 className="w-4 h-4 mr-2" />
              {isEditing ? "Done Editing" : "Edit"}
            </Button>
            <Button
              onClick={handleReject}
              variant="outline"
              size="sm"
              className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
              disabled={isLoading}
            >
              <XCircle className="w-4 h-4 mr-2" />
              Reject
            </Button>
          </div>

          <Button
            onClick={handleApprove}
            className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="animate-spin mr-2">⏳</span>
            ) : (
              <CheckCircle2 className="w-4 h-4 mr-2" />
            )}
            {isLoading ? "Approving..." : "Approve & Queue"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            ✓ Approved emails will be scheduled to send at 9 AM your timezone
          </p>
        </div>
      </Card>
    </motion.div>
  );
}

