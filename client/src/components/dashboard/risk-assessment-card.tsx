import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";

export default function RiskAssessmentCard() {
  const { data: assessments } = useQuery({
    queryKey: ["/api/health/assessments"],
    select: (data: any[]) => data?.[0], // Get latest assessment
  });

  const latestAssessment = assessments as any;

  const getRiskDisplay = (riskLevel?: string) => {
    switch (riskLevel) {
      case "high":
        return {
          color: "red",
          bgGradient: "bg-gradient-to-br from-red-50 to-red-100 border-red-200",
          iconBg: "risk-high",
          icon: "fas fa-exclamation-triangle",
          textColor: "text-red-800",
          subtextColor: "text-red-600",
          detailColor: "text-red-700",
        };
      case "medium":
        return {
          color: "orange",
          bgGradient: "bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200",
          iconBg: "risk-medium",
          icon: "fas fa-exclamation-circle",
          textColor: "text-orange-800",
          subtextColor: "text-orange-600",
          detailColor: "text-orange-700",
        };
      case "low":
      default:
        return {
          color: "green",
          bgGradient: "bg-gradient-to-br from-green-50 to-green-100 border-green-200",
          iconBg: "risk-low",
          icon: "fas fa-check",
          textColor: "text-green-800",
          subtextColor: "text-green-600",
          detailColor: "text-green-700",
        };
    }
  };

  const riskDisplay = getRiskDisplay(latestAssessment?.riskLevel);

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4 flex items-center space-x-2">
          <i className="fas fa-chart-line text-primary"></i>
          <span>Risk Assessment</span>
        </h3>
        
        {latestAssessment ? (
          <>
            {/* Risk Score Display */}
            <div className="mb-6">
              <div className={`text-center p-6 rounded-lg ${riskDisplay.bgGradient} border`}>
                <div className={`w-16 h-16 mx-auto mb-3 rounded-full ${riskDisplay.iconBg} flex items-center justify-center shadow-lg`}>
                  <i className={`${riskDisplay.icon} text-white text-xl`}></i>
                </div>
                <div className={`text-2xl font-bold ${riskDisplay.textColor} mb-1 capitalize`} data-testid="text-risk-level">
                  {latestAssessment.riskLevel} Risk
                </div>
                <div className={`text-sm ${riskDisplay.subtextColor} mb-3`} data-testid="text-confidence">
                  Confidence: {Math.round(parseFloat(latestAssessment.confidence) * 100)}%
                </div>
                <div className={`text-xs ${riskDisplay.detailColor}`} data-testid="text-risk-message">
                  {latestAssessment.riskLevel === "high" 
                    ? "Your symptoms require immediate medical attention."
                    : latestAssessment.riskLevel === "medium"
                    ? "Your symptoms suggest you should consult a healthcare provider."
                    : "Your symptoms suggest minimal health concerns. Continue monitoring."
                  }
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-3">
              <h4 className="font-medium text-card-foreground text-sm">Recommended Actions:</h4>
              <div className="space-y-2">
                {(latestAssessment.recommendations as string[])?.map((recommendation, index) => (
                  <div key={index} className="flex items-start space-x-2 text-sm">
                    <i className={`fas fa-circle-check ${
                      latestAssessment.riskLevel === "high" ? "text-red-500" :
                      latestAssessment.riskLevel === "medium" ? "text-orange-500" :
                      "text-green-500"
                    } mt-0.5 text-xs`}></i>
                    <span className="text-muted-foreground" data-testid={`text-recommendation-${index}`}>
                      {recommendation}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <i className="fas fa-stethoscope text-3xl mb-4 text-muted-foreground/50"></i>
            <p className="text-sm">Complete a health assessment to see your risk level</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
