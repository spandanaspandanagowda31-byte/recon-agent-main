import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ManualLead } from "./ManualLeadEntry";
import { BarChart3, PieChart, TrendingUp, Activity } from "lucide-react";

interface LeadAnalyticsChartsProps {
  leads: ManualLead[];
}

export const LeadAnalyticsCharts = ({ leads }: LeadAnalyticsChartsProps) => {
  // Calculate statistics
  const totalLeads = leads.length;
  const highValueLeads = leads.filter((l) => l.segment === "high").length;
  const mediumValueLeads = leads.filter((l) => l.segment === "medium").length;
  const lowValueLeads = leads.filter((l) => l.segment === "low").length;

  const averageScore = totalLeads > 0
    ? Math.round(leads.reduce((sum, lead) => sum + lead.score, 0) / totalLeads)
    : 0;

  const averageEngagement = totalLeads > 0
    ? Math.round(leads.reduce((sum, lead) => sum + lead.engagement, 0) / totalLeads)
    : 0;

  // Industry breakdown
  const industryBreakdown = leads.reduce((acc, lead) => {
    acc[lead.industry] = (acc[lead.industry] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topIndustries = Object.entries(industryBreakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  // Score distribution
  const scoreRanges = {
    "90-100": leads.filter((l) => l.score >= 90 && l.score <= 100).length,
    "80-89": leads.filter((l) => l.score >= 80 && l.score < 90).length,
    "70-79": leads.filter((l) => l.score >= 70 && l.score < 80).length,
    "60-69": leads.filter((l) => l.score >= 60 && l.score < 70).length,
    "0-59": leads.filter((l) => l.score < 60).length,
  };

  const maxScoreCount = Math.max(...Object.values(scoreRanges), 1);

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-2xl font-bold text-foreground">{totalLeads}</p>
              </div>
              <Activity className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Score</p>
                <p className="text-2xl font-bold text-foreground">{averageScore}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Engagement</p>
                <p className="text-2xl font-bold text-foreground">{averageEngagement}%</p>
              </div>
              <Activity className="w-8 h-8 text-accent" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Value</p>
                <p className="text-2xl font-bold text-foreground">{highValueLeads}</p>
              </div>
              <BarChart3 className="w-8 h-8 text-warning" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Segment Distribution */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Segment Distribution
            </CardTitle>
            <CardDescription>Lead quality breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            {totalLeads === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No leads added yet. Add leads to see analytics.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">High Value</span>
                    <span className="text-muted-foreground">
                      {highValueLeads} ({totalLeads > 0 ? Math.round((highValueLeads / totalLeads) * 100) : 0}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-success h-4 rounded-full transition-all duration-500"
                      style={{ width: `${totalLeads > 0 ? (highValueLeads / totalLeads) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">Medium Value</span>
                    <span className="text-muted-foreground">
                      {mediumValueLeads} ({totalLeads > 0 ? Math.round((mediumValueLeads / totalLeads) * 100) : 0}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-warning h-4 rounded-full transition-all duration-500"
                      style={{ width: `${totalLeads > 0 ? (mediumValueLeads / totalLeads) * 100 : 0}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">Low Value</span>
                    <span className="text-muted-foreground">
                      {lowValueLeads} ({totalLeads > 0 ? Math.round((lowValueLeads / totalLeads) * 100) : 0}%)
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                    <div
                      className="bg-danger h-4 rounded-full transition-all duration-500"
                      style={{ width: `${totalLeads > 0 ? (lowValueLeads / totalLeads) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Industry Breakdown */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Top Industries
            </CardTitle>
            <CardDescription>Lead distribution by industry</CardDescription>
          </CardHeader>
          <CardContent>
            {topIndustries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No industry data yet. Add leads to see breakdown.
              </div>
            ) : (
              <div className="space-y-4">
                {topIndustries.map(([industry, count]) => (
                  <div key={industry} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground capitalize">{industry}</span>
                      <span className="text-muted-foreground">
                        {count} ({totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0}%)
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-primary h-3 rounded-full transition-all duration-500"
                        style={{ width: `${totalLeads > 0 ? (count / totalLeads) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Score Distribution */}
        <Card className="lg:col-span-2 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Score Distribution
            </CardTitle>
            <CardDescription>Number of leads in each score range</CardDescription>
          </CardHeader>
          <CardContent>
            {totalLeads === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No score data yet. Add leads to see distribution.
              </div>
            ) : (
              <div className="space-y-4">
                {Object.entries(scoreRanges).map(([range, count]) => (
                  <div key={range} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground">Score {range}</span>
                      <span className="text-muted-foreground">{count} leads</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-6 overflow-hidden">
                      <div
                        className="bg-gradient-primary h-6 rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                        style={{ width: `${(count / maxScoreCount) * 100}%` }}
                      >
                        {count > 0 && (
                          <span className="text-xs font-semibold text-white">{count}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
