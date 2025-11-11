"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Heart,
  Bug,
  Lightbulb,
} from "lucide-react";

type FeedbackType = "feature" | "bug" | "compliment" | "idea";

interface FeedbackForm {
  type: FeedbackType;
  title: string;
  description: string;
  email: string;
}

export default function FeedbackPage() {
  const [formData, setFormData] = useState<FeedbackForm>({
    type: "idea",
    title: "",
    description: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const feedbackTypes: Array<{ value: FeedbackType; label: string; icon: React.ReactNode; color: string }> = [
    {
      value: "feature",
      label: "Feature Request",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "from-blue-400 to-blue-600",
    },
    {
      value: "bug",
      label: "Bug Report",
      icon: <Bug className="w-5 h-5" />,
      color: "from-red-400 to-red-600",
    },
    {
      value: "compliment",
      label: "Compliment",
      icon: <Heart className="w-5 h-5" />,
      color: "from-pink-400 to-pink-600",
    },
    {
      value: "idea",
      label: "General Idea",
      icon: <Lightbulb className="w-5 h-5" />,
      color: "from-amber-400 to-amber-600",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit feedback");
      }

      setSuccess(true);
      setFormData({
        type: "idea",
        title: "",
        description: "",
        email: "",
      });

      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to submit feedback"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <MessageSquare className="w-8 h-8 text-[#009de0]" />
          <h1 className="text-3xl font-bold text-foreground">Feedback</h1>
        </div>
        <p className="text-muted-foreground">
          Help us improve QuoteLeads. Share your thoughts, report bugs, or
          request features.
        </p>
      </motion.div>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-green-50 border border-green-200 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-green-900">Thank you!</p>
            <p className="text-sm text-green-700">
              Your feedback has been submitted. We read every message!
            </p>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Error</p>
            <p className="text-sm text-red-700">{error}</p>
          </div>
        </motion.div>
      )}

      {/* Feedback Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Submit Feedback</CardTitle>
            <CardDescription>
              What would you like to tell us?
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Feedback Type Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Feedback Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {feedbackTypes.map((type) => (
                    <motion.button
                      key={type.value}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFormData({ ...formData, type: type.value })}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        formData.type === type.value
                          ? `border-[#009de0] bg-gradient-to-br ${type.color} text-white shadow-lg`
                          : "border-border hover:border-[#009de0] text-foreground"
                      }`}
                    >
                      <div className="flex items-center justify-center gap-2">
                        {type.icon}
                        <span className="text-sm font-medium">
                          {type.label}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Brief summary of your feedback"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#009de0]"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  placeholder="Tell us more about your feedback..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  rows={5}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#009de0] resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {formData.description.length}/500 characters
                </p>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email (optional)
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#009de0]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  So we can follow up with you if needed
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={loading || !formData.title || !formData.description}
                className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white h-12"
                size="lg"
              >
                {loading ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="p-4 rounded-lg bg-blue-50 border border-blue-200"
      >
        <p className="text-sm text-blue-700">
          <strong>Pro tip:</strong> Feature requests with the most votes get
          implemented first. Upvote requests from other users to show your
          support!
        </p>
      </motion.div>
    </div>
  );
}
