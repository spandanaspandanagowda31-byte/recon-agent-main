import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ManualLead } from "./ManualLeadEntry";
import { Filter } from "lucide-react";

interface ConversionFunnelChartProps {
  leads: ManualLead[];
}

export const ConversionFunnelChart = ({ leads }: ConversionFunnelChartProps) => {
  const totalLeads = leads.length;
  const qualifiedLeads = leads.filter((l) => l.score >= 60).length;
  const highValueLeads = leads.filter((l) => l.segment === "high").length;
  const estimatedConversions = Math.round(highValueLeads * 0.4); // 40% conversion rate for high value

  const stages = [
    { name: "Total Leads", count: totalLeads, color: "bg-primary" },
    { name: "Qualified", count: qualifiedLeads, color: "bg-accent" },
    { name: "High Value", count: highValueLeads, color: "bg-success" },
    { name: "Est. Conversions", count: estimatedConversions, color: "bg-warning" },
  ];

  const maxCount = totalLeads || 1;

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Conversion Funnel
        </CardTitle>
        <CardDescription>Lead progression through qualification stages</CardDescription>
      </CardHeader>
      <CardContent>
        {totalLeads === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No leads to display. Add leads to see the conversion funnel.
          </div>
        ) : (
          <div className="space-y-6">
            {stages.map((stage, index) => {
              const percentage = totalLeads > 0 ? (stage.count / maxCount) * 100 : 0;
              const widthPercent = Math.max(percentage, 10); // Minimum 10% width for visibility
              
              return (
                <div key={stage.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{stage.name}</span>
                    <span className="text-muted-foreground">
                      {stage.count} ({totalLeads > 0 ? Math.round((stage.count / totalLeads) * 100) : 0}%)
                    </span>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-muted rounded-lg h-16 flex items-center justify-center overflow-hidden">
                      <div
                        className={`${stage.color} h-full rounded-lg transition-all duration-700 flex items-center justify-center`}
                        style={{ width: `${widthPercent}%` }}
                      >
                        <span className="text-white font-bold text-lg">{stage.count}</span>
                      </div>
                    </div>
                  </div>
                  {index < stages.length - 1 && (
                    <div className="flex justify-center">
                      <div className="w-0.5 h-4 bg-border" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
