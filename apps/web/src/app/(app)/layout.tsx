"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Inbox,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  Lightbulb,
  Map,
  MessageCircle,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    href: "/app",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/app/leads",
    icon: Inbox,
    label: "Leads",
  },
  {
    href: "/app/approvals",
    icon: MessageSquare,
    label: "Approvals",
    badge: true,
  },
  {
    href: "/app/sequences",
    icon: Map,
    label: "Sequences",
  },
  {
    href: "/app/feedback",
    icon: MessageCircle,
    label: "Feedback",
  },
  {
    href: "/roadmap",
    icon: Compass,
    label: "Roadmap",
  },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!user) {
          const redirectTarget = pathname && pathname !== "/" ? pathname : "/app";
          router.replace(`/signin?redirectTo=${encodeURIComponent(redirectTarget)}`);
          return;
        }

        setUser(user);
      } catch (error) {
        console.error("Failed to load auth session", error);
        router.replace("/signin");
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [supabase, router, pathname]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/signin");
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-[#009de0] rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : "-100%" }}
        transition={{ duration: 0.3 }}
        className="fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-blue-50 to-white border-r border-blue-100 overflow-y-auto lg:static lg:translate-x-0"
      >
        <div className="p-6 space-y-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#009de0] to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">QL</span>
            </div>
            <span className="font-bold text-lg text-foreground">QuoteLeads</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="ml-auto lg:hidden"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <motion.button
                    whileHover={{ translateX: 4 }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-blue-100 transition-colors text-left group"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Icon className="w-5 h-5 text-[#009de0]" />
                    <span className="font-medium flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    )}
                  </motion.button>
                </Link>
              );
            })}
          </nav>

          {/* Settings */}
          <div className="border-t border-blue-200 pt-6">
            <Link href="/settings">
              <motion.button
                whileHover={{ translateX: 4 }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-blue-100 transition-colors"
                onClick={() => setSidebarOpen(false)}
              >
                <Settings className="w-5 h-5 text-[#009de0]" />
                <span className="font-medium">Settings</span>
              </motion.button>
            </Link>
          </div>

          {/* User Info & Logout */}
          <div className="border-t border-blue-200 pt-6 space-y-3">
            <div className="px-4 py-3 rounded-lg bg-blue-50 border border-blue-200">
              <p className="text-xs text-muted-foreground">Signed in as</p>
              <p className="text-sm font-medium text-foreground truncate">{user?.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors font-medium"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-blue-100 px-6 py-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-blue-50 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex-1"></div>

            <div className="flex items-center gap-4">
              <button className="px-4 py-2 rounded-lg border border-blue-200 hover:bg-blue-50 transition-colors text-sm font-medium">
                Help
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="p-6 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}
    </div>
  );
}

