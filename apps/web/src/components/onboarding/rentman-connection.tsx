"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getRentmanAuthorizationUrl } from "@/lib/oauth/rentman";
import { CheckCircle2, AlertCircle, Loader2, ExternalLink } from "lucide-react";
import Image from "next/image";

interface RentmanConnectionProps {
  isConnected: boolean;
  isLoading?: boolean;
  onConnect?: () => void;
}

export function RentmanConnection({
  isConnected,
  isLoading = false,
  onConnect,
}: RentmanConnectionProps) {
  const [error, setError] = useState<string | null>(null);

  const handleConnect = () => {
    setError(null);

    try {
      // Generate random state for CSRF protection
      const state = Math.random().toString(36).substring(7);
      sessionStorage.setItem("rentman_oauth_state", state);

      const callbackUrl = `${window.location.origin}/api/auth/callback/rentman`;
      const authUrl = getRentmanAuthorizationUrl(callbackUrl, state);

      window.location.href = authUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to start OAuth flow"
      );
    }
  };

  if (isConnected) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
                <div>
                  <CardTitle className="text-green-900">
                    Rentman Connected ✓
                  </CardTitle>
                  <CardDescription className="text-green-700">
                    Your customers have been imported
                  </CardDescription>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-green-800">
              Your Rentman customers are now available in the leads list. You
              can discover new leads and reach out to them.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Connect Rentman</CardTitle>
          <CardDescription>
            Import your existing customers to build email sequences
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Benefits */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground text-sm">Benefits</h4>
            {[
              "Import all existing Rentman customers",
              "Auto-populate email addresses",
              "Qualify leads based on customer data",
              "Never send duplicates to existing customers",
            ].map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="text-[#009de0] mt-0.5">✓</span>
                <span className="text-sm text-muted-foreground">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Error message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}

          {/* CTA Button */}
          <Button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full bg-[#009de0] hover:bg-[#0089c9]"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <ExternalLink className="w-4 h-4 mr-2" />
                Connect Rentman Account
              </>
            )}
          </Button>

          {/* Info */}
          <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
            <p className="text-xs text-blue-700">
              <strong>Note:</strong> We'll securely connect to your Rentman
              account and import your customer list. You can disconnect anytime
              in settings.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

