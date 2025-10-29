import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Auth } from "@/components/Auth";
import { Button } from "@/components/ui/button";
import { LeadScoreCard } from "@/components/LeadScoreCard";
import { LeadTable } from "@/components/LeadTable";
import { SegmentChart } from "@/components/SegmentChart";
import { CampaignTriggers } from "@/components/CampaignTriggers";
import { ApiConfig } from "@/components/ApiConfig";
import { ManualLeadEntry, ManualLead } from "@/components/ManualLeadEntry";
import { LeadAnalyticsCharts } from "@/components/LeadAnalyticsCharts";
import { ConversionFunnelChart } from "@/components/ConversionFunnelChart";
import { EngagementTrendChart } from "@/components/EngagementTrendChart";
import { TrendingUp, Users, Target, Zap, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { toast } = useToast();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [apiEndpoint, setApiEndpoint] = useState("");
  const [manualLeads, setManualLeads] = useState<ManualLead[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    });
  };

  const handleLeadAdded = (lead: ManualLead) => {
    setManualLeads((prev) => [lead, ...prev]);
  };

  // Calculate metrics including manual leads
  const totalLeadsCount = 1247 + manualLeads.length;
  const highValueCount = 342 + manualLeads.filter((l) => l.segment === "high").length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background-subtle to-background">
        <div className="text-lg text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return <Auth />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">LeadOptima</h1>
                <p className="text-sm text-muted-foreground">Predictive Lead Intelligence</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ApiConfig endpoint={apiEndpoint} onEndpointChange={setApiEndpoint} />
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
          <LeadScoreCard
            title="High-Value Leads"
            value={highValueCount.toString()}
            change="+12.5%"
            icon={TrendingUp}
            variant="success"
          />
          <LeadScoreCard
            title="Total Leads"
            value={totalLeadsCount.toLocaleString()}
            change="+8.2%"
            icon={Users}
            variant="primary"
          />
          <LeadScoreCard
            title="Conversion Rate"
            value="27.4%"
            change="+5.3%"
            icon={Target}
            variant="warning"
          />
          <LeadScoreCard
            title="Active Campaigns"
            value="18"
            change="+3"
            icon={Zap}
            variant="accent"
          />
        </div>

        {/* Manual Lead Entry */}
        <ManualLeadEntry onLeadAdded={handleLeadAdded} />

        {/* Analytics Charts - Shows after adding leads */}
        {manualLeads.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Your Lead Analytics</h2>
            <LeadAnalyticsCharts leads={manualLeads} />
            
            {/* Additional Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ConversionFunnelChart leads={manualLeads} />
              <EngagementTrendChart leads={manualLeads} />
            </div>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lead Table */}
          <div className="lg:col-span-2">
            <LeadTable apiEndpoint={apiEndpoint} manualLeads={manualLeads} />
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <SegmentChart />
            <CampaignTriggers />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
