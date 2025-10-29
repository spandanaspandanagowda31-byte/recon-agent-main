import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export const SegmentChart = () => {
  const segments = [
    { name: "High Value", count: 342, percentage: 27, color: "bg-success" },
    { name: "Medium Value", count: 531, percentage: 43, color: "bg-warning" },
    { name: "Low Value", count: 374, percentage: 30, color: "bg-danger" },
  ];

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-lg">Lead Segments</CardTitle>
        <CardDescription>Distribution by conversion likelihood</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {segments.map((segment) => (
          <div key={segment.name} className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">{segment.name}</span>
              <span className="text-muted-foreground">
                {segment.count} ({segment.percentage}%)
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div
                className={`${segment.color} h-3 rounded-full transition-all duration-500 relative overflow-hidden`}
                style={{ width: `${segment.percentage}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
