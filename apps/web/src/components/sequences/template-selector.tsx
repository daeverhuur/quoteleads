"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEQUENCE_TEMPLATES } from "@/lib/sequences/templates";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface TemplateSelectorProps {
  selectedType?: string;
  onSelect: (templateType: string) => void;
}

export function TemplateSelector({ selectedType, onSelect }: TemplateSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(SEQUENCE_TEMPLATES).map(([key, template]) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card
              className={`cursor-pointer transition-all ${
                selectedType === template.template_type
                  ? "ring-2 ring-[#009de0]"
                  : "hover:shadow-lg"
              }`}
              onClick={() => onSelect(template.template_type)}
            >
              <CardContent className="pt-6 pb-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      {template.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {template.description}
                    </p>
                  </div>
                  {selectedType === template.template_type && (
                    <CheckCircle className="w-5 h-5 text-[#009de0] flex-shrink-0 ml-2" />
                  )}
                </div>

                <div className="space-y-2 mt-4 pt-4 border-t">
                  <p className="text-xs font-medium text-muted-foreground">
                    {template.steps.length} step{template.steps.length !== 1 ? "s" : ""}
                  </p>
                  {template.steps.map((step, idx) => (
                    <div key={idx} className="text-xs text-muted-foreground truncate">
                      <span className="font-medium">Step {step.step_number}:</span> {step.subject}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

