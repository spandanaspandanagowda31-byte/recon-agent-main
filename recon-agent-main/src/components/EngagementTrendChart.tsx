import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ManualLead } from "./ManualLeadEntry";
import { TrendingUp } from "lucide-react";

interface EngagementTrendChartProps {
  leads: ManualLead[];
}

export const EngagementTrendChart = ({ leads }: EngagementTrendChartProps) => {
  // Group leads by engagement ranges
  const engagementRanges = {
    "90-100%": leads.filter((l) => l.engagement >= 90).length,
    "80-89%": leads.filter((l) => l.engagement >= 80 && l.engagement < 90).length,
    "70-79%": leads.filter((l) => l.engagement >= 70 && l.engagement < 80).length,
    "60-69%": leads.filter((l) => l.engagement >= 60 && l.engagement < 70).length,
    "50-59%": leads.filter((l) => l.engagement >= 50 && l.engagement < 60).length,
    "Below 50%": leads.filter((l) => l.engagement < 50).length,
  };

  const maxCount = Math.max(...Object.values(engagementRanges), 1);
  const totalLeads = leads.length;

  const getBarColor = (range: string) => {
    if (range.startsWith("90") || range.startsWith("80")) return "bg-success";
    if (range.startsWith("70") || range.startsWith("60")) return "bg-warning";
    return "bg-danger";
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Engagement Distribution
        </CardTitle>
        <CardDescription>Lead engagement levels breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        {totalLeads === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No engagement data yet. Add leads to see distribution.
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(engagementRanges).map(([range, count]) => (
              <div key={range} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{range}</span>
                  <span className="text-muted-foreground">
                    {count} leads ({totalLeads > 0 ? Math.round((count / totalLeads) * 100) : 0}%)
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-8 overflow-hidden">
                  <div
                    className={`${getBarColor(range)} h-8 rounded-full transition-all duration-500 flex items-center justify-end pr-3`}
                    style={{ width: `${(count / maxCount) * 100}%` }}
                  >
                    {count > 0 && (
                      <span className="text-sm font-semibold text-white">{count}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
