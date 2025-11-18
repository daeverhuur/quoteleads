"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plus, Edit2, Trash2, Mail } from "lucide-react";
import Link from "next/link";

interface Sequence {
  id: string;
  name: string;
  template_type: string;
  steps: any[];
  active: boolean;
  created_at: string;
  draft_count?: number;
  sent_count?: number;
}

export default function SequencesPage() {
  const [sequences, setSequences] = useState<Sequence[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchSequences();
  }, []);

  const fetchSequences = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/sequences");
      if (!response.ok) throw new Error("Failed to fetch sequences");
      const data = await response.json();
      setSequences(data.sequences || []);
    } catch (error) {
      console.error("Error fetching sequences:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this sequence?")) return;
    
    try {
      setDeleting(id);
      const response = await fetch(`/api/sequences/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete sequence");
      setSequences(sequences.filter(s => s.id !== id));
    } catch (error) {
      console.error("Error deleting sequence:", error);
      alert("Failed to delete sequence");
    } finally {
      setDeleting(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-1/3" />
        <div className="h-64 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  if (sequences.length === 0) {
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
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-[#009de0]" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-2">No sequences yet</h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Create an email sequence to define your cold outreach, follow-up, and nurture campaigns.
              </p>
              <Link href="/app/sequences/new">
                <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
                  Create Sequence
                  <Plus className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Email Sequences</h1>
          <p className="text-lg text-muted-foreground">
            Manage {sequences.length} sequence{sequences.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Link href="/app/sequences/new">
          <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            New Sequence
          </Button>
        </Link>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {sequences.map((sequence, idx) => (
          <motion.div
            key={sequence.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{sequence.name}</CardTitle>
                <CardDescription>
                  {sequence.template_type.charAt(0).toUpperCase() + sequence.template_type.slice(1)} · {sequence.steps.length} step{sequence.steps.length !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Drafts</p>
                    <p className="text-lg font-semibold text-foreground">{sequence.draft_count || 0}</p>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3">
                    <p className="text-xs text-muted-foreground">Sent</p>
                    <p className="text-lg font-semibold text-foreground">{sequence.sent_count || 0}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Link href={`/app/sequences/${sequence.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    onClick={() => handleDelete(sequence.id)}
                    disabled={deleting === sequence.id}
                    className="px-3"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

