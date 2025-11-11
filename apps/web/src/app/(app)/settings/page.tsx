"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Settings,
  Zap,
  LogOut,
  Mail,
  FileJson,
  CheckCircle2,
  Circle,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import Link from "next/link";

interface Connection {
  provider: string;
  connected: boolean;
  connectedAt?: string;
  lastSync?: string;
}

interface UserSettings {
  email: string;
  plan: "free" | "ltd";
  connections: Record<string, Connection>;
  emailsPerDay: number;
  leadsPerMonth: number;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    // Mock data for now - would be fetched from /api/settings
    setSettings({
      email: "user@example.com",
      plan: "free",
      connections: {
        rentman: {
          provider: "Rentman",
          connected: false,
        },
        gmail: {
          provider: "Gmail",
          connected: false,
        },
        outlook: {
          provider: "Outlook",
          connected: false,
        },
      },
      emailsPerDay: 5,
      leadsPerMonth: 100,
    });
    setLoading(false);
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#009de0] border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading settings...</p>
        </div>
      </div>
    );
  }

  const planLimits = settings.plan === "ltd" 
    ? { emails: 50, leads: 500 }
    : { emails: 5, leads: 100 };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-8 h-8 text-[#009de0]" />
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        </div>
        <p className="text-muted-foreground">
          Manage your account, connections, and preferences
        </p>
      </motion.div>

      {/* Account Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-foreground">Account</h2>

        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Email Address
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  value={settings.email}
                  disabled
                  className="flex-1 px-3 py-2 rounded-lg border border-border bg-muted text-foreground"
                />
                <Button variant="outline" size="sm">
                  <Mail className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Verified and cannot be changed
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <Button variant="outline" className="w-full">
                Change Password
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.section>

      {/* Plan Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-foreground">Billing & Plan</h2>

        <Card className={settings.plan === "ltd" ? "border-green-200 bg-green-50" : ""}>
          <CardHeader>
            <CardTitle className={settings.plan === "ltd" ? "text-green-900" : ""}>
              {settings.plan === "ltd" ? "🎉 Lifetime Deal" : "Free Trial"}
            </CardTitle>
            <CardDescription className={settings.plan === "ltd" ? "text-green-700" : ""}>
              {settings.plan === "ltd"
                ? "You have lifetime access to all features"
                : "Upgrade to unlock unlimited features"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-white border border-border">
                <p className="text-sm text-muted-foreground">Emails per day</p>
                <p className="text-2xl font-bold text-foreground">
                  {planLimits.emails}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-border">
                <p className="text-sm text-muted-foreground">Leads per month</p>
                <p className="text-2xl font-bold text-foreground">
                  {planLimits.leads}
                </p>
              </div>
            </div>

            {settings.plan === "free" && (
              <Link href="/checkout">
                <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 hover:from-[#0089c9] hover:to-blue-700">
                  <Zap className="w-4 h-4 mr-2" />
                  Upgrade to Lifetime Deal - 297
                </Button>
              </Link>
            )}

            {settings.plan === "ltd" && (
              <div className="p-3 rounded-lg bg-green-100 border border-green-300">
                <p className="text-sm font-medium text-green-900">
                  Thank you for your support!
                </p>
                <p className="text-xs text-green-800">
                  You get early access to new features and priority support.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.section>

      {/* Connections Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-foreground">Integrations</h2>

        {Object.entries(settings.connections).map(([key, connection]) => (
          <Card key={key}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {connection.connected ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                  <div>
                    <CardTitle className="text-base">
                      {connection.provider}
                    </CardTitle>
                    <CardDescription>
                      {connection.connected
                        ? `Connected since ${new Date(
                            connection.connectedAt!
                          ).toLocaleDateString()}`
                        : "Not connected"}
                    </CardDescription>
                  </div>
                </div>
                <Button
                  variant={connection.connected ? "destructive" : "default"}
                  size="sm"
                >
                  {connection.connected ? "Disconnect" : "Connect"}
                </Button>
              </div>
            </CardHeader>
          </Card>
        ))}
      </motion.section>

      {/* Data Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h2 className="text-lg font-semibold text-foreground">Data</h2>

        <Card>
          <CardHeader>
            <CardTitle>Export Your Data</CardTitle>
            <CardDescription>
              Download all your leads, drafts, and activity logs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full">
              <FileJson className="w-4 h-4 mr-2" />
              Export as JSON
            </Button>
            <p className="text-xs text-muted-foreground">
              You can download your data anytime. It will include all leads,
              email drafts, engagement history, and settings.
            </p>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-900">Danger Zone</CardTitle>
            <CardDescription className="text-red-800">
              Irreversible actions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium text-red-900 mb-2">Delete Account</h4>
              <p className="text-sm text-red-700 mb-3">
                This will permanently delete your account and all associated
                data. This action cannot be undone.
              </p>
              <Button variant="destructive">Delete My Account</Button>
            </div>
          </CardContent>
        </Card>
      </motion.section>

      {/* Logout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full"
          size="lg"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </motion.div>
    </div>
  );
}
