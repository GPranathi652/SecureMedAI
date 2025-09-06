import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AssessmentHistory() {
  const { data: assessments, isLoading } = useQuery({
    queryKey: ["/api/health/assessments"],
  }) as { data: any[], isLoading: boolean };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffHours < 24) {
      if (diffHours < 1) {
        return "Just now";
      }
      return `${Math.floor(diffHours)} hours ago`;
    } else if (diffDays < 2) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high": return "bg-red-500";
      case "medium": return "bg-orange-500";
      case "low": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  const getRiskTextColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "high": return "text-red-700";
      case "medium": return "text-orange-700";
      case "low": return "text-green-700";
      default: return "text-gray-700";
    }
  };

  const getSymptomChips = (symptoms: string[]) => {
    return symptoms.slice(0, 3).map((symptom, index) => {
      const colors = [
        "bg-blue-100 text-blue-800",
        "bg-purple-100 text-purple-800",
        "bg-red-100 text-red-800",
        "bg-orange-100 text-orange-800",
        "bg-yellow-100 text-yellow-800",
        "bg-green-100 text-green-800",
      ];
      return (
        <span key={index} className={`inline-block ${colors[index % colors.length]} text-xs px-2 py-1 rounded-full`}>
          {symptom.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
        </span>
      );
    });
  };

  if (isLoading) {
    return (
      <Card className="shadow-sm border border-border">
        <CardContent className="p-6">
          <div className="text-center py-8">
            <i className="fas fa-spinner fa-spin text-2xl text-muted-foreground mb-4"></i>
            <p className="text-muted-foreground">Loading assessment history...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold text-card-foreground mb-6 flex items-center space-x-2">
          <i className="fas fa-history text-primary"></i>
          <span data-testid="text-history-title">Recent Health Assessments</span>
        </h2>

        {(assessments as any[])?.length > 0 ? (
          <>
            {/* Assessment History Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Symptoms</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Risk Level</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Confidence</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(assessments as any[]).map((assessment: any, index: number) => (
                    <tr key={assessment.id} className="hover:bg-muted/30 transition-colors" data-testid={`row-assessment-${index}`}>
                      <td className="py-3 px-4 text-sm text-foreground">
                        <div className="font-medium" data-testid={`text-date-${index}`}>
                          {formatDate(assessment.createdAt)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Assessment #{assessment.id.slice(-6)}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex flex-wrap gap-1" data-testid={`symptoms-${index}`}>
                          {getSymptomChips(assessment.symptoms || [])}
                          {assessment.symptoms?.length > 3 && (
                            <span className="text-xs text-muted-foreground">
                              +{assessment.symptoms.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 ${getRiskColor(assessment.riskLevel)} rounded-full`}></div>
                          <span className={`font-medium capitalize ${getRiskTextColor(assessment.riskLevel)}`} data-testid={`text-risk-${index}`}>
                            {assessment.riskLevel}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground" data-testid={`text-confidence-${index}`}>
                        {Math.round(parseFloat(assessment.confidence) * 100)}%
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="text-primary hover:text-primary/80 text-xs font-medium p-0 h-auto"
                          data-testid={`button-view-details-${index}`}
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <div className="text-sm text-muted-foreground" data-testid="text-assessment-count">
                Showing {(assessments as any[])?.length || 0} assessment{((assessments as any[])?.length || 0) !== 1 ? 's' : ''}
              </div>
              {((assessments as any[])?.length || 0) >= 10 && (
                <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 text-sm font-medium">
                  View All Assessments
                </Button>
              )}
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <i className="fas fa-clipboard-list text-3xl mb-4 text-muted-foreground/50"></i>
            <p className="text-sm">No health assessments yet</p>
            <p className="text-xs mt-1">Complete your first assessment to see your history here</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
