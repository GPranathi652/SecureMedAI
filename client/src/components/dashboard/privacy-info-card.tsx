import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyInfoCard() {
  const { data: metrics } = useQuery({
    queryKey: ["/api/privacy/metrics"],
  }) as { data: any };

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4 flex items-center space-x-2">
          <i className="fas fa-shield-alt text-primary"></i>
          <span>Data Protection</span>
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Personal Data</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-lock text-green-500"></i>
              <span className="text-xs text-green-600 font-medium" data-testid="text-encryption-status">
                AES-256 Encrypted
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">ML Training</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-user-secret text-blue-500"></i>
              <span className="text-xs text-blue-600 font-medium" data-testid="text-privacy-status">
                Differential Privacy
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <span className="text-sm text-muted-foreground">Data Storage</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-server text-purple-500"></i>
              <span className="text-xs text-purple-600 font-medium" data-testid="text-storage-status">
                Local Processing
              </span>
            </div>
          </div>
          
          {/* Privacy Metrics */}
          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
            <div className="text-xs text-muted-foreground mb-2">Privacy Metrics:</div>
            <div className="flex justify-between text-xs">
              <span data-testid="text-epsilon">ε (Epsilon): {(metrics as any)?.epsilon || "0.1"}</span>
              <span data-testid="text-delta">δ (Delta): {(metrics as any)?.delta || "1e-5"}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
