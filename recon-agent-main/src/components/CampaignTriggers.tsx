import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Bell, TrendingUp, Zap } from "lucide-react";

export const CampaignTriggers = () => {
  const triggers = [
    {
      id: 1,
      type: "Email Campaign",
      icon: Mail,
      count: 23,
      status: "active",
      description: "High-value lead nurture",
    },
    {
      id: 2,
      type: "Sales Alert",
      icon: Bell,
      count: 12,
      status: "active",
      description: "Hot lead notification",
    },
    {
      id: 3,
      type: "Re-engagement",
      icon: TrendingUp,
      count: 8,
      status: "pending",
      description: "Dormant lead revival",
    },
    {
      id: 4,
      type: "Auto-qualifier",
      icon: Zap,
      count: 45,
      status: "active",
      description: "Score threshold trigger",
    },
  ];

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Automated Triggers</CardTitle>
        <CardDescription>Active campaign workflows</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {triggers.map((trigger) => {
          const Icon = trigger.icon;
          return (
            <div
              key={trigger.id}
              className="flex items-start gap-3 p-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-medium text-sm text-foreground">{trigger.type}</h4>
                  <Badge
                    variant={trigger.status === "active" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {trigger.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{trigger.description}</p>
                <span className="text-xs font-semibold text-primary">{trigger.count} triggered today</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
