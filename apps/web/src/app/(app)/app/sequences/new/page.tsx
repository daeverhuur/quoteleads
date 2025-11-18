"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TemplateSelector } from "@/components/sequences/template-selector";
import { SequenceBuilder } from "@/components/sequences/sequence-builder";
import { SEQUENCE_TEMPLATES, SequenceStep, validateSequenceSteps } from "@/lib/sequences/templates";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

type BuildStep = SequenceStep;

export default function CreateSequencePage() {
  const router = useRouter();
  const [step, setStep] = useState<"template" | "details" | "builder">("template");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [sequenceSteps, setSequenceSteps] = useState<BuildStep[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSelectTemplate = (templateType: string) => {
    setSelectedTemplate(templateType);
    const template = Object.values(SEQUENCE_TEMPLATES).find(
      (t) => t.template_type === templateType
    );
    if (template) {
      setSequenceSteps(template.steps);
      setStep("details");
    }
  };

  const handleCreateSequence = async () => {
    setError("");

    if (!name.trim()) {
      setError("Sequence name is required");
      return;
    }

    const validation = validateSequenceSteps(sequenceSteps);
    if (!validation.valid) {
      setError(validation.errors.join(", "));
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("/api/sequences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          template_type: selectedTemplate,
          steps: sequenceSteps,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create sequence");
      }

      const sequence = await response.json();
      router.push("/app/sequences");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create sequence");
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-3xl font-bold text-foreground">Create Email Sequence</h1>
          <p className="text-muted-foreground">
            {step === "template" && "Choose a template to get started"}
            {step === "details" && "Enter sequence details"}
            {step === "builder" && "Customize your sequence"}
          </p>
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
      >
        {step === "template" && (
          <Card>
            <CardHeader>
              <CardTitle>Select a Template</CardTitle>
              <CardDescription>
                Choose a starting template or create from scratch
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TemplateSelector
                selectedType={selectedTemplate}
                onSelect={handleSelectTemplate}
              />
            </CardContent>
          </Card>
        )}

        {step === "details" && (
          <Card>
            <CardHeader>
              <CardTitle>Sequence Details</CardTitle>
              <CardDescription>
                Give your sequence a descriptive name
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Sequence Name
                </label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., Event Venue Cold Outreach"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Template Type
                </label>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-foreground font-medium capitalize">
                    {selectedTemplate}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {sequenceSteps.length} step{sequenceSteps.length !== 1 ? "s" : ""} included
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setStep("template")}
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep("builder")}
                  className="bg-[#009de0]"
                >
                  Customize Sequence
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {step === "builder" && (
          <div className="space-y-6">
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
                    placeholder="E.g., Event Venue Cold Outreach"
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
                  initialSteps={sequenceSteps}
                  onChange={setSequenceSteps}
                />
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep("details")}
              >
                Back
              </Button>
              <Button
                onClick={handleCreateSequence}
                disabled={loading}
                className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                {loading ? "Creating..." : "Create Sequence"}
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

