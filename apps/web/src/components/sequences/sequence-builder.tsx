"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Plus, Trash2, Edit2 } from "lucide-react";

export interface Step {
  step_number: number;
  subject: string;
  body: string;
  delay_hours?: number;
}

interface SequenceBuilderProps {
  initialSteps?: Step[];
  onChange: (steps: Step[]) => void;
}

export function SequenceBuilder({ initialSteps = [], onChange }: SequenceBuilderProps) {
  const [steps, setSteps] = useState<Step[]>(initialSteps.length > 0 ? initialSteps : [
    { step_number: 1, subject: "", body: "" }
  ]);
  const [editingStep, setEditingStep] = useState<number | null>(null);

  const handleAddStep = () => {
    const newStep: Step = {
      step_number: steps.length + 1,
      subject: "",
      body: "",
      delay_hours: 24,
    };
    const updatedSteps = [...steps, newStep];
    setSteps(updatedSteps);
    onChange(updatedSteps);
  };

  const handleDeleteStep = (index: number) => {
    const updatedSteps = steps.filter((_, i) => i !== index);
    // Renumber steps
    updatedSteps.forEach((step, i) => {
      step.step_number = i + 1;
    });
    setSteps(updatedSteps);
    onChange(updatedSteps);
  };

  const handleUpdateStep = (index: number, field: keyof Step, value: any) => {
    const updatedSteps = [...steps];
    updatedSteps[index] = {
      ...updatedSteps[index],
      [field]: value,
    };
    setSteps(updatedSteps);
    onChange(updatedSteps);
  };

  return (
    <div className="space-y-6">
      {steps.map((step, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#009de0] text-white flex items-center justify-center font-semibold text-sm">
                    {step.step_number}
                  </div>
                  <div>
                    <CardTitle className="text-lg">Step {step.step_number}</CardTitle>
                    {step.delay_hours && step.step_number > 1 && (
                      <CardDescription>
                        Sends {step.delay_hours} hours after previous email
                      </CardDescription>
                    )}
                  </div>
                </div>
                {steps.length > 1 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteStep(index)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Subject
                </label>
                <Input
                  value={step.subject}
                  onChange={(e) => handleUpdateStep(index, "subject", e.target.value)}
                  placeholder="E.g., Quick question about {company_name}"
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Use variables: {"{contact_name}"}, {"{company_name}"}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email Body
                </label>
                <textarea
                  value={step.body}
                  onChange={(e) => handleUpdateStep(index, "body", e.target.value)}
                  placeholder="Write your email body here. You can use variables like {contact_name} and {company_name}."
                  className="w-full min-h-[150px] p-3 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-[#009de0]"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Variables are automatically substituted when emails are generated.
                </p>
              </div>

              {step.step_number > 1 && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Delay Before Sending (hours)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={step.delay_hours || 24}
                    onChange={(e) => handleUpdateStep(index, "delay_hours", parseInt(e.target.value))}
                    className="w-full"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    How long to wait after the previous email before sending this one.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      ))}

      <Button
        onClick={handleAddStep}
        variant="outline"
        className="w-full border-dashed"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Another Step
      </Button>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <strong>Tip:</strong> Create sequences with 1-5 steps. Include a delay after the first email to allow time for responses. Use personalization variables to make emails feel custom.
        </p>
      </div>
    </div>
  );
}

