"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Lock, Mail, Zap, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

const steps = [
  {
    id: 1,
    title: "Connect Rentman",
    description: "Import your existing customers to help AI find similar leads",
    icon: Zap,
  },
  {
    id: 2,
    title: "Teach AI Your Voice",
    description: "Connect Gmail/Outlook or upload emails for style learning",
    icon: Mail,
  },
  {
    id: 3,
    title: "Set Criteria",
    description: "Define industries, locations, and company sizes to target",
    icon: MapPin,
  },
  {
    id: 4,
    title: "Discover Leads",
    description: "Preview AI-discovered leads matching your ideal customer",
    icon: Lock,
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [completed, setCompleted] = useState<number[]>([]);

  const handleNext = () => {
    if (currentStep < 4) {
      setCompleted([...completed, currentStep]);
      setCurrentStep(currentStep + 1);
    } else {
      // Onboarding complete - go to dashboard
      router.push("/app");
    }
  };

  const handleSkip = () => {
    router.push("/app");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4">
      <div className="max-w-4xl mx-auto py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#009de0] to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">QL</span>
            </div>
            <h1 className="text-4xl font-bold">Welcome to QuoteLeads</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's get you set up to discover, engage, and convert leads in 4 simple steps
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Steps Timeline */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = completed.includes(step.id);

              return (
                <motion.button
                  key={step.id}
                  onClick={() => isCompleted && setCurrentStep(step.id)}
                  whileHover={{ translateX: 4 }}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isActive
                      ? "border-[#009de0] bg-blue-50"
                      : isCompleted
                      ? "border-green-200 bg-green-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isCompleted
                          ? "bg-green-500"
                          : isActive
                          ? "bg-[#009de0]"
                          : "bg-gray-200"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* Content Area */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Step {currentStep} of 4</CardTitle>
                <CardDescription>
                  {steps[currentStep - 1].title}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Step 1: Rentman */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="text-sm text-foreground mb-4">
                        Connect your Rentman account to import existing customers and analyze patterns
                      </p>
                      <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
                        <Zap className="w-4 h-4 mr-2" />
                        Connect Rentman
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground text-center">
                      or skip to manually set criteria
                    </p>
                  </div>
                )}

                {/* Step 2: Email Style */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Mail className="w-4 h-4 mr-2" />
                        Connect Gmail
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Mail className="w-4 h-4 mr-2" />
                        Connect Outlook
                      </Button>
                    </div>
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-border"></div>
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="px-2 bg-background text-muted-foreground">or</span>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full justify-start">
                      Upload Email Samples
                    </Button>
                  </div>
                )}

                {/* Step 3: Criteria */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Industries</label>
                      <Input placeholder="e.g., Event Planning, Equipment Rental" className="mt-2" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Location</label>
                      <Input placeholder="e.g., London, UK" className="mt-2" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Search Radius (km)</label>
                      <Input type="number" placeholder="100" className="mt-2" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Company Size</label>
                      <div className="flex gap-2 mt-2">
                        <Input placeholder="Min" className="w-1/2" />
                        <Input placeholder="Max" className="w-1/2" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Preview */}
                {currentStep === 4 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
                      <h4 className="font-semibold text-foreground mb-2">🎉 You're All Set!</h4>
                      <p className="text-sm text-muted-foreground">
                        Your profile is ready. Let's discover some leads and see the magic happen.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                      <p className="text-sm font-medium text-foreground mb-2">Coming Next:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>✓ Discover qualified leads</li>
                        <li>✓ Preview AI-written emails in your style</li>
                        <li>✓ Approve before sending</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3 pt-6 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={handleSkip}
                    className="flex-1"
                  >
                    Skip for Now
                  </Button>
                  <Button
                    onClick={handleNext}
                    className="flex-1 bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white"
                  >
                    {currentStep === 4 ? (
                      <>
                        Go to Dashboard
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Progress Indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-12">
          <div className="flex gap-2 justify-center">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`h-2 rounded-full transition-all ${
                  step.id <= currentStep ? "w-8 bg-[#009de0]" : "w-2 bg-gray-300"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

