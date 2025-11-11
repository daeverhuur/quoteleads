"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Search,
  Filter,
  Mail,
  Phone,
  MapPin,
  Star,
  MoreVertical,
  ChevronRight,
  Loader2,
  Download,
  Plus,
} from "lucide-react";
import Link from "next/link";

interface Lead {
  id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  city?: string;
  quality_score: number;
  source: string;
  last_emailed?: string;
  status: "new" | "engaged" | "contacted" | "qualified";
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "new" | "engaged" | "contacted">("all");
  const [selectedLeads, setSelectedLeads] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    setLoading(true);
    try {
      // Mock data for now - would be fetched from /api/leads
      setLeads([
        {
          id: "1",
          company_name: "Acme Corp",
          contact_name: "John Smith",
          email: "john@acme.com",
          phone: "+1 (555) 123-4567",
          city: "San Francisco, CA",
          quality_score: 85,
          source: "rentman",
          status: "new",
        },
        {
          id: "2",
          company_name: "TechFlow Inc",
          contact_name: "Sarah Johnson",
          email: "sarah@techflow.io",
          phone: "+1 (555) 234-5678",
          city: "New York, NY",
          quality_score: 92,
          source: "discovery",
          status: "engaged",
        },
        {
          id: "3",
          company_name: "BuildRight Ltd",
          contact_name: "Mike Davis",
          email: "mike@buildright.com",
          city: "Austin, TX",
          quality_score: 72,
          source: "rentman",
          status: "new",
        },
      ]);
    } catch (error) {
      console.error("Failed to load leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.contact_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filter === "all" || lead.status === filter;

    return matchesSearch && matchesFilter;
  });

  const toggleSelectLead = (id: string) => {
    const newSelected = new Set(selectedLeads);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedLeads(newSelected);
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: "bg-blue-50 text-blue-700 border-blue-200",
      engaged: "bg-green-50 text-green-700 border-green-200",
      contacted: "bg-amber-50 text-amber-700 border-amber-200",
      qualified: "bg-purple-50 text-purple-700 border-purple-200",
    };
    return colors[status] || colors.new;
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-green-600";
    if (score >= 70) return "text-amber-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Leads</h1>
            <p className="text-muted-foreground">
              {filteredLeads.length} leads found
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button className="bg-[#009de0] hover:bg-[#0089c9]">
              <Plus className="w-4 h-4 mr-2" />
              Add Lead
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4"
      >
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by company, contact, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-[#009de0]"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {["all", "new", "engaged", "contacted"].map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status as any)}
              className={
                filter === status
                  ? "bg-[#009de0] hover:bg-[#0089c9]"
                  : ""
              }
            >
              <Filter className="w-4 h-4 mr-2" />
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Button>
          ))}
        </div>
      </motion.div>

      {/* Leads Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
            {selectedLeads.size > 0 && (
              <CardDescription>
                {selectedLeads.size} lead(s) selected
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-[#009de0]" />
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No leads found</p>
                <Button className="bg-[#009de0] hover:bg-[#0089c9]">
                  Discover Leads
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4">
                        <input
                          type="checkbox"
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedLeads(new Set(filteredLeads.map(l => l.id)));
                            } else {
                              setSelectedLeads(new Set());
                            }
                          }}
                          className="rounded"
                        />
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Company
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Contact
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Location
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Score
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((lead, idx) => (
                      <motion.tr
                        key={lead.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="border-b border-border hover:bg-muted transition-colors"
                      >
                        <td className="py-3 px-4">
                          <input
                            type="checkbox"
                            checked={selectedLeads.has(lead.id)}
                            onChange={() => toggleSelectLead(lead.id)}
                            className="rounded"
                          />
                        </td>
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-semibold text-foreground">
                              {lead.company_name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              <Mail className="w-3 h-3 inline mr-1" />
                              {lead.email}
                            </p>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-foreground">{lead.contact_name}</p>
                          {lead.phone && (
                            <p className="text-sm text-muted-foreground">
                              <Phone className="w-3 h-3 inline mr-1" />
                              {lead.phone}
                            </p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          {lead.city && (
                            <div className="flex items-center gap-1 text-muted-foreground text-sm">
                              <MapPin className="w-3 h-3" />
                              {lead.city}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <Star className={`w-4 h-4 fill-current ${getScoreColor(
                              lead.quality_score
                            )}`} />
                            <span className={`font-semibold ${getScoreColor(
                              lead.quality_score
                            )}`}>
                              {lead.quality_score}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-xs font-semibold px-2 py-1 rounded border ${getStatusColor(
                            lead.status
                          )}`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <Link href={`/app/leads/${lead.id}`}>
                            <Button variant="ghost" size="sm">
                              <ChevronRight className="w-4 h-4" />
                            </Button>
                          </Link>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Bulk Actions */}
      {selectedLeads.size > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 bg-white border border-border rounded-lg shadow-lg p-4 flex items-center justify-between"
        >
          <p className="text-sm font-medium">
            {selectedLeads.size} lead(s) selected
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setSelectedLeads(new Set())}
            >
              Cancel
            </Button>
            <Button className="bg-[#009de0] hover:bg-[#0089c9]">
              Create Sequence
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
