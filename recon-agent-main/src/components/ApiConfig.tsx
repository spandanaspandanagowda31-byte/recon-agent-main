import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Settings, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ApiConfigProps {
  endpoint: string;
  onEndpointChange: (endpoint: string) => void;
}

export const ApiConfig = ({ endpoint, onEndpointChange }: ApiConfigProps) => {
  const [tempEndpoint, setTempEndpoint] = useState(endpoint);
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const { toast } = useToast();

  const handleTestConnection = async () => {
    if (!tempEndpoint) {
      toast({
        title: "Endpoint Required",
        description: "Please enter your Python backend API endpoint.",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(`${tempEndpoint}/health`, {
        method: "GET",
      });

      if (response.ok) {
        setIsConnected(true);
        toast({
          title: "Connection Successful",
          description: "Successfully connected to Python ML backend.",
        });
      } else {
        throw new Error("Connection failed");
      }
    } catch (error) {
      setIsConnected(false);
      toast({
        title: "Connection Failed",
        description: "Could not connect to the Python backend. Please check the endpoint.",
        variant: "destructive",
      });
    }
  };

  const handleSave = () => {
    onEndpointChange(tempEndpoint);
    setIsOpen(false);
    toast({
      title: "Settings Saved",
      description: "API endpoint configuration has been updated.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Settings className="w-4 h-4" />
          API Config
          {isConnected && <CheckCircle2 className="w-4 h-4 text-success" />}
          {endpoint && !isConnected && <AlertCircle className="w-4 h-4 text-warning" />}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Python Backend Configuration</DialogTitle>
          <DialogDescription>
            Connect to your Python ML model backend for real-time lead scoring predictions.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label htmlFor="endpoint">API Endpoint</Label>
            <Input
              id="endpoint"
              placeholder="https://your-python-backend.com/api"
              value={tempEndpoint}
              onChange={(e) => setTempEndpoint(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Your Python backend should expose endpoints like /leads, /score, and /health
            </p>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
            <h4 className="font-semibold text-foreground">Required Endpoints:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• <code className="text-xs bg-background px-1 py-0.5 rounded">GET /health</code> - Health check</li>
              <li>• <code className="text-xs bg-background px-1 py-0.5 rounded">GET /leads</code> - Fetch all leads with scores</li>
              <li>• <code className="text-xs bg-background px-1 py-0.5 rounded">POST /score</code> - Score individual lead</li>
              <li>• <code className="text-xs bg-background px-1 py-0.5 rounded">POST /trigger</code> - Trigger campaign actions</li>
            </ul>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleTestConnection} variant="outline" className="flex-1">
              Test Connection
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Save Configuration
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
