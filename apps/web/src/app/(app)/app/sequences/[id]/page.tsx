"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SequenceBuilder } from "@/components/sequences/sequence-builder";
import { validateSequenceSteps } from "@/lib/sequences/templates";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";

interface Sequence {
  id: string;
  name: string;
  template_type: string;
  steps: any[];
  active: boolean;
}

export default function EditSequencePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [sequence, setSequence] = useState<Sequence | null>(null);
  const [name, setName] = useState("");
  const [steps, setSteps] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSequence();
  }, [id]);

  const fetchSequence = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/sequences/${id}`);
      if (!response.ok) throw new Error("Failed to fetch sequence");
      const data = await response.json();
      setSequence(data);
      setName(data.name);
      setSteps(data.steps || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load sequence");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setError("");

    if (!name.trim()) {
      setError("Sequence name is required");
      return;
    }

    const validation = validateSequenceSteps(steps);
    if (!validation.valid) {
      setError(validation.errors.join(", "));
      return;
    }

    try {
      setSaving(true);
      const response = await fetch(`/api/sequences/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          steps,
        }),
      });

      if (!response.ok) throw new Error("Failed to save sequence");
      
      const updated = await response.json();
      setSequence(updated);
      alert("Sequence saved successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save sequence");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this sequence? This cannot be undone.")) {
      return;
    }

    try {
      setDeleting(true);
      const response = await fetch(`/api/sequences/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete sequence");
      router.push("/app/sequences");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete sequence");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="h-10 bg-gray-200 rounded animate-pulse w-1/3" />
        <div className="h-96 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  if (!sequence) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Sequence not found</p>
        <Link href="/app/sequences">
          <Button className="mt-4">Back to Sequences</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <Link href="/app/sequences">
          <Button variant="ghost" size="sm" className="px-2">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Edit Sequence</h1>
          <p className="text-muted-foreground">Customize your email sequence</p>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700"
        >
          {error}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>Sequence Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Sequence Name
              </label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Email Steps</CardTitle>
            <CardDescription>
              Customize the email templates for your sequence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SequenceBuilder
              initialSteps={steps}
              onChange={setSteps}
            />
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Link href="/app/sequences" className="flex-1">
            <Button variant="outline" className="w-full">
              Cancel
            </Button>
          </Link>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="flex-1 bg-gradient-to-r from-[#009de0] to-blue-600 text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? "Saving..." : "Save Changes"}
          </Button>
          <Button
            onClick={handleDelete}
            disabled={deleting}
            variant="destructive"
            className="px-4"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

