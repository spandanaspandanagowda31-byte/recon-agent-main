import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { UserPlus, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email address").max(255, "Email too long"),
  phone: z.string().trim().min(10, "Phone must be at least 10 digits").max(20, "Phone too long"),
  company: z.string().trim().min(2, "Company name required").max(100, "Company name too long"),
  industry: z.string().min(1, "Please select an industry"),
  engagement: z.number().min(0).max(100),
  notes: z.string().max(500, "Notes too long").optional(),
});

export interface ManualLead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  score: number;
  segment: "high" | "medium" | "low";
  engagement: number;
  lastActive: string;
  notes?: string;
  createdAt: string;
}

interface ManualLeadEntryProps {
  onLeadAdded: (lead: ManualLead) => void;
}

export const ManualLeadEntry = ({ onLeadAdded }: ManualLeadEntryProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    industry: "",
    engagement: 50,
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const calculateScore = (engagement: number, industry: string) => {
    // Simple scoring algorithm - can be replaced with Python ML backend call
    let baseScore = engagement;
    
    // Industry multiplier
    const industryMultipliers: Record<string, number> = {
      technology: 1.2,
      finance: 1.15,
      healthcare: 1.1,
      retail: 1.0,
      manufacturing: 0.95,
      other: 0.9,
    };
    
    const multiplier = industryMultipliers[industry] || 1.0;
    const finalScore = Math.min(100, Math.round(baseScore * multiplier));
    
    return finalScore;
  };

  const getSegment = (score: number): "high" | "medium" | "low" => {
    if (score >= 80) return "high";
    if (score >= 60) return "medium";
    return "low";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    try {
      // Validate form data
      const validatedData = leadSchema.parse({
        ...formData,
        engagement: Number(formData.engagement),
      });

      // Calculate score
      const score = calculateScore(validatedData.engagement, validatedData.industry);
      const segment = getSegment(score);

      // Create lead object
      const newLead: ManualLead = {
        id: `manual-${Date.now()}`,
        name: validatedData.name,
        email: validatedData.email,
        phone: validatedData.phone,
        company: validatedData.company,
        industry: validatedData.industry,
        score,
        segment,
        engagement: validatedData.engagement,
        lastActive: "Just now",
        notes: validatedData.notes,
        createdAt: new Date().toISOString(),
      };

      // Call parent handler
      onLeadAdded(newLead);

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        industry: "",
        engagement: 50,
        notes: "",
      });

      toast({
        title: "Lead Added Successfully",
        description: `${newLead.name} has been added with a score of ${score}`,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(fieldErrors);
        toast({
          title: "Validation Error",
          description: "Please check all fields and try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          Manual Lead Entry
        </CardTitle>
        <CardDescription>Add leads manually and get instant AI scoring</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={errors.name ? "border-danger" : ""}
              />
              {errors.name && <p className="text-xs text-danger">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@company.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={errors.email ? "border-danger" : ""}
              />
              {errors.email && <p className="text-xs text-danger">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                placeholder="+1 (555) 000-0000"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={errors.phone ? "border-danger" : ""}
              />
              {errors.phone && <p className="text-xs text-danger">{errors.phone}</p>}
            </div>

            {/* Company */}
            <div className="space-y-2">
              <Label htmlFor="company">Company Name *</Label>
              <Input
                id="company"
                placeholder="Acme Corp"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className={errors.company ? "border-danger" : ""}
              />
              {errors.company && <p className="text-xs text-danger">{errors.company}</p>}
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <Label htmlFor="industry">Industry *</Label>
              <Select
                value={formData.industry}
                onValueChange={(value) => setFormData({ ...formData, industry: value })}
              >
                <SelectTrigger className={errors.industry ? "border-danger" : ""}>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
              {errors.industry && <p className="text-xs text-danger">{errors.industry}</p>}
            </div>

            {/* Engagement Level */}
            <div className="space-y-2">
              <Label htmlFor="engagement">Engagement Level: {formData.engagement}%</Label>
              <input
                id="engagement"
                type="range"
                min="0"
                max="100"
                value={formData.engagement}
                onChange={(e) => setFormData({ ...formData, engagement: Number(e.target.value) })}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes (Optional)</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional information about this lead..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="resize-none"
              rows={3}
            />
            {errors.notes && <p className="text-xs text-danger">{errors.notes}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Adding Lead...
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" />
                Add Lead
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
