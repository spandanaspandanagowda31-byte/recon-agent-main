import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeadScoreCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  variant: "success" | "primary" | "warning" | "accent";
}

export const LeadScoreCard = ({ title, value, change, icon: Icon, variant }: LeadScoreCardProps) => {
  const variantStyles = {
    success: "bg-gradient-success text-success-foreground",
    primary: "bg-gradient-primary text-primary-foreground",
    warning: "bg-gradient-warning text-warning-foreground",
    accent: "bg-accent text-accent-foreground",
  };

  const changeColor = change.startsWith("+") ? "text-success" : "text-danger";

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={cn("p-3 rounded-xl", variantStyles[variant])}>
            <Icon className="w-6 h-6" />
          </div>
          <span className={cn("text-sm font-semibold px-2 py-1 rounded-full bg-muted", changeColor)}>
            {change}
          </span>
        </div>
        <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
        <p className="text-3xl font-bold text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
};
