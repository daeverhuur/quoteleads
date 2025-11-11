"use client";

import { motion } from "framer-motion";
import { Mail, Eye, Link2, Reply, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

interface TimelineEvent {
  type: "sent" | "delivered" | "opened" | "clicked" | "replied";
  timestamp: string;
  metadata?: {
    clicked_link?: string;
    bounce_type?: string;
    [key: string]: any;
  };
}

interface EngagementTimelineProps {
  events: TimelineEvent[];
}

export function EngagementTimeline({ events }: EngagementTimelineProps) {
  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const getEventIcon = (type: string) => {
    switch (type) {
      case "sent":
        return <Mail className="w-4 h-4" />;
      case "delivered":
        return <CheckCircle2 className="w-4 h-4" />;
      case "opened":
        return <Eye className="w-4 h-4" />;
      case "clicked":
        return <Link2 className="w-4 h-4" />;
      case "replied":
        return <Reply className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const getEventLabel = (type: string) => {
    const labels: Record<string, string> = {
      sent: "Email Sent",
      delivered: "Delivered",
      opened: "Email Opened",
      clicked: "Link Clicked",
      replied: "Reply Received",
    };
    return labels[type] || type;
  };

  const getEventColor = (type: string) => {
    const colors: Record<string, string> = {
      sent: "bg-gray-100 text-gray-600",
      delivered: "bg-blue-100 text-blue-600",
      opened: "bg-green-100 text-green-600",
      clicked: "bg-purple-100 text-purple-600",
      replied: "bg-amber-100 text-amber-600",
    };
    return colors[type] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="space-y-4">
      {sortedEvents.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Mail className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p>No engagement events yet</p>
        </div>
      ) : (
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-green-200 to-purple-200" />

          {/* Events */}
          <div className="space-y-6">
            {sortedEvents.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center ${getEventColor(
                    event.type
                  )} ring-4 ring-white`}
                >
                  {getEventIcon(event.type)}
                </div>

                {/* Event content */}
                <div className="bg-white rounded-lg p-4 border border-border hover:border-primary transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {getEventLabel(event.type)}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {format(
                          new Date(event.timestamp),
                          "MMM d, yyyy h:mm a"
                        )}
                      </p>

                      {/* Additional metadata */}
                      {event.metadata?.clicked_link && (
                        <div className="mt-2 text-sm">
                          <p className="text-muted-foreground">
                            Clicked:{" "}
                            <a
                              href={event.metadata.clicked_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#009de0] hover:underline break-all"
                            >
                              {event.metadata.clicked_link}
                            </a>
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Event type badge */}
                    <div
                      className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ml-4 ${getEventColor(
                        event.type
                      )}`}
                    >
                      {event.type}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

