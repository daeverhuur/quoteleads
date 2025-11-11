"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, MessageSquare, Clock, CheckCircle2, Zap } from "lucide-react";
import Link from "next/link";

interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  status: "planned" | "in_progress" | "completed";
  votes: number;
  userVoted: boolean;
  category: "feature" | "improvement" | "performance";
  estimatedRelease?: string;
}

const roadmapItems: RoadmapItem[] = [
  {
    id: "1",
    title: "Gmail Integration",
    description: "Send emails through your Gmail account with automatic CC tracking",
    status: "in_progress",
    votes: 127,
    userVoted: false,
    category: "feature",
    estimatedRelease: "Jan 2025",
  },
  {
    id: "2",
    title: "Outlook Integration",
    description: "Native Outlook email sending with open tracking via read receipts",
    status: "in_progress",
    votes: 98,
    userVoted: false,
    category: "feature",
    estimatedRelease: "Jan 2025",
  },
  {
    id: "3",
    title: "Email Sequences",
    description: "Create multi-step email campaigns with delays and conditions",
    status: "planned",
    votes: 203,
    userVoted: true,
    category: "feature",
    estimatedRelease: "Feb 2025",
  },
  {
    id: "4",
    title: "Lead Scoring AI",
    description: "Automatic lead ranking based on engagement and fit score",
    status: "planned",
    votes: 156,
    userVoted: false,
    category: "improvement",
    estimatedRelease: "Feb 2025",
  },
  {
    id: "5",
    title: "A/B Testing",
    description: "Test different email variations to optimize open rates",
    status: "planned",
    votes: 89,
    userVoted: false,
    category: "feature",
    estimatedRelease: "Mar 2025",
  },
  {
    id: "6",
    title: "API Access",
    description: "REST API for custom integrations and automations",
    status: "planned",
    votes: 145,
    userVoted: false,
    category: "feature",
    estimatedRelease: "Q1 2025",
  },
  {
    id: "7",
    title: "Performance",
    description: "50% faster page loads and API response times",
    status: "in_progress",
    votes: 67,
    userVoted: false,
    category: "performance",
    estimatedRelease: "Jan 2025",
  },
  {
    id: "8",
    title: "Dark Mode",
    description: "Optional dark theme for late-night productivity",
    status: "planned",
    votes: 234,
    userVoted: true,
    category: "improvement",
  },
];

const statusConfig = {
  planned: {
    icon: Clock,
    label: "Planned",
    color: "from-blue-400 to-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
  },
  in_progress: {
    icon: Zap,
    label: "In Progress",
    color: "from-amber-400 to-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-700",
  },
  completed: {
    icon: CheckCircle2,
    label: "Completed",
    color: "from-green-400 to-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-700",
  },
};

export default function RoadmapPage() {
  const [items, setItems] = useState(roadmapItems);
  const [filterStatus, setFilterStatus] = useState<"all" | "planned" | "in_progress" | "completed">("all");
  const [filterCategory, setFilterCategory] = useState<"all" | "feature" | "improvement" | "performance">("all");

  const filteredItems = items.filter((item) => {
    const statusMatch = filterStatus === "all" || item.status === filterStatus;
    const categoryMatch = filterCategory === "all" || item.category === filterCategory;
    return statusMatch && categoryMatch;
  });

  const handleVote = (id: string) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              userVoted: !item.userVoted,
              votes: item.userVoted ? item.votes - 1 : item.votes + 1,
            }
          : item
      )
    );
  };

  const sortedItems = [...filteredItems].sort((a, b) => b.votes - a.votes);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 md:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto mb-12"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            QuoteLeads Roadmap
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vote on features you want to see next. Your feedback shapes our
            product development.
          </p>
        </div>

        {/* CTA */}
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/app/feedback">
            <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white">
              <MessageSquare className="w-4 h-4 mr-2" />
              Submit Feedback
            </Button>
          </Link>
          <Button variant="outline">
            View Completed (5)
          </Button>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          <div>
            <p className="text-sm font-medium text-foreground mb-2">Status</p>
            <div className="flex gap-2 flex-wrap">
              {(
                ["all", "planned", "in_progress", "completed"] as const
              ).map((status) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                  className={
                    filterStatus === status
                      ? "bg-[#009de0] hover:bg-[#0089c9]"
                      : ""
                  }
                >
                  {status === "all"
                    ? "All"
                    : status === "in_progress"
                    ? "In Progress"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground mb-2">Category</p>
            <div className="flex gap-2 flex-wrap">
              {(
                ["all", "feature", "improvement", "performance"] as const
              ).map((category) => (
                <Button
                  key={category}
                  variant={filterCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterCategory(category)}
                  className={
                    filterCategory === category
                      ? "bg-[#009de0] hover:bg-[#0089c9]"
                      : ""
                  }
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Items */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {sortedItems.length === 0 ? (
            <Card>
              <CardContent className="pt-12 text-center">
                <p className="text-muted-foreground mb-4">
                  No items match your filters
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilterStatus("all");
                    setFilterCategory("all");
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
          ) : (
            sortedItems.map((item, idx) => {
              const config =
                statusConfig[item.status as keyof typeof statusConfig];
              const StatusIcon = config.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Card className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        {/* Content */}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">
                              {item.title}
                            </h3>
                            <div
                              className={`px-2 py-1 rounded text-xs font-medium flex items-center gap-1 ${config.bg} ${config.border} border ${config.text}`}
                            >
                              <StatusIcon className="w-3 h-3" />
                              {config.label}
                            </div>
                          </div>

                          <p className="text-muted-foreground text-sm mb-3">
                            {item.description}
                          </p>

                          <div className="flex items-center gap-4 flex-wrap text-sm">
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <span className="text-xs uppercase font-medium">
                                {item.category}
                              </span>
                            </div>

                            {item.estimatedRelease && (
                              <div className="flex items-center gap-1 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span className="text-xs">
                                  {item.estimatedRelease}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Vote Button */}
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleVote(item.id)}
                          className={`flex flex-col items-center gap-2 px-4 py-3 rounded-lg transition-all ${
                            item.userVoted
                              ? "bg-gradient-to-br from-[#009de0] to-blue-600 text-white shadow-lg"
                              : "bg-gray-100 text-foreground hover:bg-gray-200"
                          }`}
                        >
                          <ThumbsUp className="w-5 h-5" />
                          <span className="font-bold text-sm">
                            {item.votes}
                          </span>
                        </motion.button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          )}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 text-center"
        >
          <p className="text-foreground mb-2">
            <strong>How voting works:</strong> Every month, we prioritize
            features with the most votes.
          </p>
          <p className="text-sm text-muted-foreground">
            Founding members (LTD customers) get priority feature requests and
            early access.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

