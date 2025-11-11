"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Inbox, MessageSquare, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const kpis = [
  {
    label: "New Leads This Week",
    value: "0",
    icon: Inbox,
    color: "from-blue-500 to-cyan-500",
  },
  {
    label: "Pending Approvals",
    value: "0",
    icon: MessageSquare,
    color: "from-purple-500 to-pink-500",
    badge: "ACTION NEEDED",
  },
  {
    label: "Active Sequences",
    value: "0",
    icon: Zap,
    color: "from-orange-500 to-red-500",
  },
  {
    label: "Open Rate",
    value: "0%",
    icon: BarChart3,
    color: "from-green-500 to-emerald-500",
  },
];

const checklist = [
  { title: "Connect Rentman", description: "Import your existing customers", completed: false },
  { title: "Set lead criteria", description: "Define your ideal customer profile", completed: false },
  { title: "Discover first leads", description: "AI finds matching prospects", completed: false },
  { title: "Create email sequence", description: "Build your outreach campaign", completed: false },
  { title: "Send first campaign", description: "Approve and launch emails", completed: false },
];

export default function DashboardPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome to QuoteLeads</h1>
        <p className="text-lg text-muted-foreground">
          Your AI-powered lead generation and approval system
        </p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${kpi.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    {kpi.badge && (
                      <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">
                        {kpi.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-3xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{kpi.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants} initial="hidden" animate="visible">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with your first campaign</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/onboarding">
                <motion.button whileHover={{ translateY: -4 }} className="w-full p-4 rounded-lg border-2 border-[#009de0] hover:bg-blue-50 transition-colors text-left group">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">Setup Wizard</h4>
                    <ArrowRight className="w-4 h-4 text-[#009de0] group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="text-sm text-muted-foreground">Complete your profile setup</p>
                </motion.button>
              </Link>

              <button className="w-full p-4 rounded-lg border-2 border-blue-200 hover:bg-blue-50 transition-colors text-left group">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">Discover Leads</h4>
                  <ArrowRight className="w-4 h-4 text-[#009de0] group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-muted-foreground">Find your next customers</p>
              </button>

              <button className="w-full p-4 rounded-lg border-2 border-blue-200 hover:bg-blue-50 transition-colors text-left group">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-foreground">Review Approvals</h4>
                  <ArrowRight className="w-4 h-4 text-[#009de0] group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-muted-foreground">Check pending emails</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Onboarding Checklist */}
      <motion.div variants={itemVariants} initial="hidden" animate="visible">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#009de0]" />
              Setup Checklist
            </CardTitle>
            <CardDescription>Complete these steps to unlock all features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {checklist.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ translateX: 4 }}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer group"
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    item.completed
                      ? "bg-green-500 border-green-500"
                      : "border-gray-300 group-hover:border-[#009de0]"
                  }`}>
                    {item.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div variants={itemVariants} initial="hidden" animate="visible">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground">No activity yet. Start by completing the setup wizard!</p>
              <Link href="/onboarding">
                <Button className="mt-4 bg-gradient-to-r from-[#009de0] to-blue-600 text-white">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

