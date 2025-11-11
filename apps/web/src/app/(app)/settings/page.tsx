"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Settings, Lock, LogOut } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-lg text-muted-foreground">
          Manage your account and integrations
        </p>
      </motion.div>

      {/* Profile Settings */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">Full Name</label>
              <Input className="mt-2" placeholder="Your name" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Email</label>
              <Input className="mt-2" type="email" placeholder="your@email.com" disabled />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground">Timezone</label>
              <Input className="mt-2" placeholder="UTC" />
            </div>
            <Button className="bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
              Save Changes
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Integrations */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Integrations</CardTitle>
            <CardDescription>Connected services and API keys</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Rentman", status: "disconnected", icon: "🏢" },
              { name: "Gmail", status: "disconnected", icon: "📧" },
              { name: "Outlook", status: "disconnected", icon: "📧" },
            ].map((integration, idx) => (
              <motion.div
                key={idx}
                whileHover={{ translateX: 4 }}
                className="flex items-center justify-between p-4 rounded-lg border border-input hover:bg-blue-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{integration.icon}</span>
                  <div>
                    <p className="font-medium text-foreground">{integration.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">
                      Status: {integration.status}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  {integration.status === "connected" ? "Disconnect" : "Connect"}
                </Button>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Plan Information */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Your Plan</CardTitle>
            <CardDescription>Manage your subscription</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200 mb-4">
              <p className="font-semibold text-foreground mb-1">Free Trial</p>
              <p className="text-sm text-muted-foreground">
                You have 7 days remaining to upgrade to QuoteLeads Lifetime Deal (€297)
              </p>
            </div>
            <Button className="w-full bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
              Upgrade to Lifetime Deal
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Danger Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>Irreversible actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
            <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

