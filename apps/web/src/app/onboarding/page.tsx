"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, ArrowRight, Lock, Mail, Zap, MapPin, Upload, AlertCircle } from "lucide-react";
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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Step 1: Rentman API key
  const [rentmanApiKey, setRentmanApiKey] = useState("");
  const [rentmanConnected, setRentmanConnected] = useState(false);

  // Step 3: Criteria form state
  const [criteria, setCriteria] = useState({
    industries: "",
    locations: "",
    company_sizes: "",
  });
  
  // Step 2: Email style state
  const [emailStyle, setEmailStyle] = useState<"gmail" | "outlook" | "upload" | null>(null);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const handleRentmanConnect = async () => {
    if (!rentmanApiKey.trim()) {
      setError("Please enter your Rentman API key");
      return;
    }

    try {
      setLoading(true);
      setError("");
      
      // Validate the API key by testing it
      const response = await fetch("/api/rentman/validate-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: rentmanApiKey }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Invalid Rentman API key");
      }

      // Store API key (will be encrypted on server)
      const result = await response.json();
      setRentmanConnected(true);
      setError("");
      
      // Auto-proceed to next step after successful connection
      setTimeout(() => {
        setCompleted([...completed, 1]);
        setCurrentStep(2);
      }, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect Rentman");
      setRentmanConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const handleGmailConnect = async () => {
    try {
      setLoading(true);
      setError("");
      // Gmail OAuth is handled by the endpoint directly
      window.location.href = "/api/email/connect-gmail";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect Gmail");
      setLoading(false);
    }
  };

  const handleOutlookConnect = async () => {
    try {
      setLoading(true);
      setError("");
      // Outlook OAuth is handled by the endpoint directly
      window.location.href = "/api/email/connect-outlook";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect Outlook");
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setLoading(true);
      setError("");
      
      const formData = new FormData();
      formData.append("files", file);

      const response = await fetch("/api/email/upload-samples", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Upload failed");
      }

      setUploadFile(file);
      setEmailStyle("upload");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCriteria = async () => {
    if (!criteria.industries || !criteria.locations) {
      setError("Please fill in industries and locations");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const industriesArray = criteria.industries
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i);
      const locationsArray = criteria.locations
        .split(",")
        .map((l) => l.trim())
        .filter((l) => l);

      const response = await fetch("/api/leads/criteria", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industries: industriesArray,
          locations: locationsArray,
          company_sizes: criteria.company_sizes
            ? criteria.company_sizes.split(",").map((s) => s.trim())
            : [],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save criteria");
      }

      handleNext();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save criteria");
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCompleted([...completed, currentStep]);
      setCurrentStep(currentStep + 1);
      setError("");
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
                {/* Error Display */}
                {error && (
                  <div className="p-4 rounded-lg bg-red-50 border border-red-200 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-900">Error</p>
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                )}

                {/* Step 1: Rentman */}
                {currentStep === 1 && (
                  <div className="space-y-4">
                    {rentmanConnected && (
                      <div className="p-4 rounded-lg bg-green-50 border border-green-200 flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-green-900">Connected!</p>
                          <p className="text-xs text-green-700">Your Rentman account is connected</p>
                        </div>
                      </div>
                    )}

                    {!rentmanConnected && (
                      <div className="space-y-4">
                        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                          <h4 className="font-semibold text-foreground mb-3">Enter Your Rentman API Key</h4>
                          <p className="text-sm text-muted-foreground mb-4">
                            This allows us to import your existing customers and analyze patterns to find similar leads.
                          </p>

                          <Input
                            type="password"
                            placeholder="Paste your Rentman API key here"
                            value={rentmanApiKey}
                            onChange={(e) => setRentmanApiKey(e.target.value)}
                            disabled={loading}
                            className="mb-4"
                          />

                          <Button 
                            onClick={handleRentmanConnect} 
                            disabled={loading || !rentmanApiKey.trim()}
                            className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 text-white"
                          >
                            <Zap className="w-4 h-4 mr-2" />
                            {loading ? "Validating..." : "Connect Rentman"}
                          </Button>
                        </div>

                        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200">
                          <p className="text-sm font-medium text-amber-900 mb-2">How to get your API key:</p>
                          <ol className="text-xs text-amber-800 space-y-2 list-decimal list-inside">
                            <li>Log in to your Rentman account</li>
                            <li>Go to Settings → API Keys (or Account Settings)</li>
                            <li>Create a new API key if you don't have one</li>
                            <li>Copy the full API key (it looks like a long alphanumeric string)</li>
                            <li>Paste it above and click "Connect Rentman"</li>
                          </ol>
                        </div>

                        <p className="text-xs text-muted-foreground text-center">
                          Your API key is encrypted and never shared
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Email Style */}
                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Button 
                        variant="outline" 
                        className="w-full justify-start"
                        onClick={handleGmailConnect}
                        disabled={loading}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        {loading ? "Connecting..." : "Connect Gmail"}
                      </Button>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start"
                        onClick={handleOutlookConnect}
                        disabled={loading}
                      >
                        <Mail className="w-4 h-4 mr-2" />
                        {loading ? "Connecting..." : "Connect Outlook"}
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
                    <div>
                      <label htmlFor="email-upload" className="block">
                        <Button 
                          variant="outline" 
                          className="w-full justify-start cursor-pointer"
                          disabled={loading}
                          asChild
                        >
                          <span>
                            <Upload className="w-4 h-4 mr-2" />
                            {uploadFile ? uploadFile.name : "Upload Email Samples"}
                          </span>
                        </Button>
                      </label>
                      <input 
                        id="email-upload"
                        type="file" 
                        multiple
                        accept=".eml,.txt,.pdf"
                        onChange={handleFileUpload}
                        disabled={loading}
                        className="hidden"
                      />
                      <p className="text-xs text-muted-foreground mt-2">
                        Upload .eml, .txt, or .pdf files (max 5 files)
                      </p>
                    </div>
                  </div>
                )}

                {/* Step 3: Criteria */}
                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground">Industries *</label>
                      <Input 
                        placeholder="e.g., Event Planning, Equipment Rental" 
                        className="mt-2"
                        value={criteria.industries}
                        onChange={(e) => setCriteria({...criteria, industries: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground mt-1">Separate with commas</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Locations *</label>
                      <Input 
                        placeholder="e.g., London UK, New York USA" 
                        className="mt-2"
                        value={criteria.locations}
                        onChange={(e) => setCriteria({...criteria, locations: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground mt-1">Separate with commas</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground">Company Sizes</label>
                      <Input 
                        placeholder="e.g., 10-50, 50-100" 
                        className="mt-2"
                        value={criteria.company_sizes}
                        onChange={(e) => setCriteria({...criteria, company_sizes: e.target.value})}
                      />
                      <p className="text-xs text-muted-foreground mt-1">Optional. Separate with commas</p>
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
                    disabled={loading}
                  >
                    Skip for Now
                  </Button>
                  <Button
                    onClick={currentStep === 3 ? handleSaveCriteria : handleNext}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700 text-white"
                  >
                    {loading ? (
                      <>
                        <span className="animate-spin mr-2">⚙️</span>
                        Loading...
                      </>
                    ) : currentStep === 4 ? (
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

