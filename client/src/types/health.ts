export interface Vitals {
  temperature?: number;
  heartRate?: number;
  bloodOxygen?: number;
  bloodPressureSystolic?: number;
  bloodPressureDiastolic?: number;
}

export interface HealthAssessmentResult {
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  confidence: number;
  recommendations: string[];
  processingTime: number;
  assessmentId: string;
}

export interface PrivacyMetrics {
  epsilon: string;
  delta: string;
  version: string;
  accuracy: string;
}
