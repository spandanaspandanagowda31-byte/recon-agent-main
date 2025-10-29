import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RefreshCw, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { ManualLead } from "./ManualLeadEntry";

interface Lead {
  id: string;
  name: string;
  email: string;
  score: number;
  segment: "high" | "medium" | "low";
  engagement: number;
  lastActive: string;
}

interface LeadTableProps {
  apiEndpoint: string;
  manualLeads: ManualLead[];
}

export const LeadTable = ({ apiEndpoint, manualLeads }: LeadTableProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  // Sample data - will be replaced with API data
  const [sampleLeads] = useState<Lead[]>([
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.j@techcorp.com",
      score: 94,
      segment: "high",
      engagement: 87,
      lastActive: "2h ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "m.chen@innovate.io",
      score: 88,
      segment: "high",
      engagement: 92,
      lastActive: "5h ago",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.r@startup.co",
      score: 76,
      segment: "medium",
      engagement: 68,
      lastActive: "1d ago",
    },
    {
      id: "4",
      name: "David Kim",
      email: "david@enterprise.net",
      score: 91,
      segment: "high",
      engagement: 85,
      lastActive: "3h ago",
    },
    {
      id: "5",
      name: "Lisa Thompson",
      email: "l.thompson@bizco.com",
      score: 62,
      segment: "medium",
      engagement: 54,
      lastActive: "2d ago",
    },
    {
      id: "6",
      name: "James Wilson",
      email: "jwilson@company.com",
      score: 43,
      segment: "low",
      engagement: 31,
      lastActive: "5d ago",
    },
  ]);

  // Combine manual leads with sample leads
  const allLeads = [...manualLeads, ...sampleLeads].sort((a, b) => b.score - a.score);

  const getScoreBadge = (score: number) => {
    if (score >= 80) return <Badge className="bg-success text-success-foreground">High</Badge>;
    if (score >= 60) return <Badge className="bg-warning text-warning-foreground">Medium</Badge>;
    return <Badge className="bg-danger text-danger-foreground">Low</Badge>;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-danger";
  };

  const handleRefresh = async () => {
    if (!apiEndpoint) {
      toast({
        title: "API Endpoint Required",
        description: "Please configure your Python backend API endpoint first.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // This will call the Python backend
      const response = await fetch(`${apiEndpoint}/leads`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Failed to fetch leads");

      const data = await response.json();
      toast({
        title: "Leads Updated",
        description: "Successfully fetched latest lead scores from Python backend.",
      });
      console.log("Lead data from Python backend:", data);
    } catch (error) {
      toast({
        title: "Connection Error",
        description: "Could not connect to Python backend. Using sample data.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">Lead Scoring Dashboard</CardTitle>
            <CardDescription>Real-time lead scores from ML predictions</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-muted rounded-lg text-sm font-medium text-muted-foreground">
            <div className="col-span-3">Lead</div>
            <div className="col-span-3">Email</div>
            <div className="col-span-2 text-center">Score</div>
            <div className="col-span-2 text-center">Engagement</div>
            <div className="col-span-2 text-right">Last Active</div>
          </div>

          {/* Rows */}
          {allLeads.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-lg font-medium mb-2">No leads yet</p>
              <p className="text-sm">Add leads manually or connect your Python backend to get started.</p>
            </div>
          ) : (
            allLeads.map((lead) => (
            <div
              key={lead.id}
              className="grid grid-cols-12 gap-4 px-4 py-3 border border-border rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <div className="col-span-3 font-medium text-foreground">{lead.name}</div>
              <div className="col-span-3 text-muted-foreground text-sm">{lead.email}</div>
              <div className="col-span-2 flex items-center justify-center gap-2">
                <span className={cn("text-lg font-bold", getScoreColor(lead.score))}>
                  {lead.score}
                </span>
                {getScoreBadge(lead.score)}
              </div>
              <div className="col-span-2 flex items-center justify-center">
                <div className="w-full bg-muted rounded-full h-2 max-w-[100px]">
                  <div
                    className={cn(
                      "h-2 rounded-full transition-all",
                      lead.engagement >= 80 ? "bg-success" : lead.engagement >= 60 ? "bg-warning" : "bg-danger"
                    )}
                    style={{ width: `${lead.engagement}%` }}
                  />
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-end gap-2 text-sm text-muted-foreground">
                {lead.lastActive}
                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
