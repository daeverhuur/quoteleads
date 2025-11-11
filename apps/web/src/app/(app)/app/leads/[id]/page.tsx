"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EngagementTimeline } from "@/components/email/engagement-timeline";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowLeft,
  MessageSquare,
  Eye,
  Link2,
  Star,
  Edit2,
  Download,
} from "lucide-react";
import Link from "next/link";

interface Lead {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  country?: string;
  website?: string;
  quality_score: number;
  source: string;
  status: string;
}

interface EngagementStats {
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  replied: number;
  events: any[];
}

export default function LeadDetailPage() {
  const params = useParams();
  const router = useRouter();
  const leadId = params.id as string;

  const [lead, setLead] = useState<Lead | null>(null);
  const [stats, setStats] = useState<EngagementStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeadDetails();
  }, [leadId]);

  const loadLeadDetails = async () => {
    setLoading(true);
    try {
      // Mock data for now
      setLead({
        id: leadId,
        company_name: "Acme Corp",
        contact_name: "John Smith",
        email: "john@acme.com",
        phone: "+1 (555) 123-4567",
        address: "123 Main St",
        city: "San Francisco",
        country: "USA",
        website: "https://acme.com",
        quality_score: 85,
        source: "rentman",
        status: "new",
      });

      setStats({
        sent: 2,
        delivered: 2,
        opened: 1,
        clicked: 0,
        replied: 0,
        events: [
          {
            type: "sent",
            timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          },
          {
            type: "delivered",
            timestamp: new Date(Date.now() - 1000 * 60 * 28).toISOString(),
          },
          {
            type: "opened",
            timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
          },
        ],
      });
    } catch (error) {
      console.error("Failed to load lead:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !lead) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full border-2 border-[#009de0] border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading lead...</p>
        </div>
      </div>
    );
  }

  const openRate = stats?.sent ? (
    ((stats.opened / stats.sent) * 100).toFixed(1)
  ) : (
    "0"
  );
  const clickRate = stats?.sent ? (
    ((stats.clicked / stats.sent) * 100).toFixed(1)
  ) : (
    "0"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {lead.contact_name}
            </h1>
            <p className="text-muted-foreground">{lead.company_name}</p>
          </div>
        </div>
        <Button className="bg-[#009de0] hover:bg-[#0089c9]">
          <MessageSquare className="w-4 h-4 mr-2" />
          Send Email
        </Button>
      </motion.div>

      {/* Main Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Left Column - Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-1 space-y-4"
        >
          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a
                  href={`mailto:${lead.email}`}
                  className="flex items-center gap-2 text-[#009de0] hover:underline"
                >
                  <Mail className="w-4 h-4" />
                  {lead.email}
                </a>
              </div>

              {lead.phone && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <a
                    href={`tel:${lead.phone}`}
                    className="flex items-center gap-2 text-foreground hover:text-[#009de0]"
                  >
                    <Phone className="w-4 h-4" />
                    {lead.phone}
                  </a>
                </div>
              )}

              {lead.address && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Address</p>
                  <div className="flex items-start gap-2 text-foreground">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      {lead.address}
                      {lead.city && `, ${lead.city}`}
                      {lead.country && `, ${lead.country}`}
                    </div>
                  </div>
                </div>
              )}

              {lead.website && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Website</p>
                  <a
                    href={lead.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#009de0] hover:underline"
                  >
                    <Globe className="w-4 h-4" />
                    Visit
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quality Score */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Lead Quality</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground">Overall Score</p>
                  <span className="text-2xl font-bold text-green-600">
                    {lead.quality_score}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#009de0] to-blue-600 h-2 rounded-full"
                    style={{ width: `${lead.quality_score}%` }}
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-border">
                <p className="text-sm text-muted-foreground mb-2">Source</p>
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium capitalize">
                  {lead.source}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Right Column - Engagement & Activity */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2 space-y-4"
        >
          {/* Engagement Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Sent
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {stats?.sent || 0}
                    </p>
                  </div>
                  <Mail className="w-8 h-8 text-blue-400 opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Open Rate
                    </p>
                    <p className="text-3xl font-bold text-green-600">
                      {openRate}%
                    </p>
                  </div>
                  <Eye className="w-8 h-8 text-green-400 opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Delivered
                    </p>
                    <p className="text-3xl font-bold text-foreground">
                      {stats?.delivered || 0}
                    </p>
                  </div>
                  <Mail className="w-8 h-8 text-amber-400 opacity-50" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Click Rate
                    </p>
                    <p className="text-3xl font-bold text-purple-600">
                      {clickRate}%
                    </p>
                  </div>
                  <Link2 className="w-8 h-8 text-purple-400 opacity-50" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Engagement Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Engagement Timeline</CardTitle>
              <CardDescription>
                All interactions with this lead
              </CardDescription>
            </CardHeader>
            <CardContent>
              {stats?.events && stats.events.length > 0 ? (
                <EngagementTimeline events={stats.events} />
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">
                    No interactions yet
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

