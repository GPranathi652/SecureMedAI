import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function ProcessingStatusCard() {
  const { data: assessments } = useQuery({
    queryKey: ["/api/health/assessments"],
    select: (data: any[]) => data?.[0], // Get latest assessment
  });

  const latestAssessment = assessments as any;

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4 flex items-center space-x-2">
          <i className="fas fa-cog text-primary"></i>
          <span>Processing Status</span>
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Data Validation</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-green-500"></i>
              <span className="text-xs text-green-600" data-testid="text-validation-status">Complete</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">ML Inference</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-green-500"></i>
              <span className="text-xs text-green-600" data-testid="text-inference-status">
                {latestAssessment ? 
                  `Complete (${(latestAssessment.processingTime / 1000).toFixed(1)}s)` :
                  "Ready"
                }
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Risk Analysis</span>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-green-500"></i>
              <span className="text-xs text-green-600" data-testid="text-analysis-status">
                {latestAssessment ? "Complete" : "Ready"}
              </span>
            </div>
          </div>
          
          {/* Processing Time Info */}
          {latestAssessment && (
            <div className="mt-4 pt-3 border-t border-border">
              <div className="text-xs text-muted-foreground">
                Total Processing Time: <span className="font-medium text-foreground" data-testid="text-processing-time">
                  {(latestAssessment.processingTime / 1000).toFixed(2)} seconds
                </span>
              </div>
              {latestAssessment.privacyMode && (
                <div className="text-xs text-muted-foreground mt-1">
                  <span className="text-blue-600 font-medium">HE Mode:</span> Enhanced privacy with encrypted computation
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
