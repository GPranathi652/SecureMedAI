import { type HealthFormData } from "@shared/schema";

interface RiskAssessment {
  riskScore: number;
  riskLevel: "low" | "medium" | "high";
  confidence: number;
  recommendations: string[];
}

const SYMPTOM_WEIGHTS: Record<string, number> = {
  "fever": 0.3,
  "cough": 0.25,
  "breathing": 0.4,
  "fatigue": 0.15,
  "headache": 0.2,
  "nausea": 0.2,
  "dizziness": 0.25,
  "pain": 0.2,
};

const HIGH_RISK_SYMPTOMS = ["breathing", "chest-pain"];
const FEVER_THRESHOLD = 100.4;
const LOW_OXYGEN_THRESHOLD = 95;
const HIGH_HEART_RATE_THRESHOLD = 100;

export async function assessHealthRisk(healthData: HealthFormData): Promise<RiskAssessment> {
  let riskScore = 0;
  const factors = [];

  // Simulate processing time for privacy mode
  if (healthData.privacyMode) {
    await new Promise(resolve => setTimeout(resolve, 2300));
  }

  // Analyze vital signs
  if (healthData.temperature && healthData.temperature >= FEVER_THRESHOLD) {
    const feverSeverity = (healthData.temperature - FEVER_THRESHOLD) / 5;
    riskScore += Math.min(feverSeverity * 0.4, 0.4);
    factors.push("elevated temperature");
  }

  if (healthData.bloodOxygen && healthData.bloodOxygen < LOW_OXYGEN_THRESHOLD) {
    const oxygenDeficit = (LOW_OXYGEN_THRESHOLD - healthData.bloodOxygen) / 10;
    riskScore += Math.min(oxygenDeficit * 0.5, 0.5);
    factors.push("low blood oxygen");
  }

  if (healthData.heartRate && healthData.heartRate > HIGH_HEART_RATE_THRESHOLD) {
    const heartRateElevation = (healthData.heartRate - HIGH_HEART_RATE_THRESHOLD) / 50;
    riskScore += Math.min(heartRateElevation * 0.3, 0.3);
    factors.push("elevated heart rate");
  }

  // Analyze symptoms
  let symptomScore = 0;
  const reportedSymptoms = healthData.symptoms || [];
  
  for (const symptom of reportedSymptoms) {
    const symptomKey = symptom.toLowerCase().replace(/[^a-z]/g, "");
    
    if (HIGH_RISK_SYMPTOMS.some(highRisk => symptomKey.includes(highRisk))) {
      symptomScore += 0.6;
      factors.push(`severe symptom: ${symptom}`);
    } else if (SYMPTOM_WEIGHTS[symptomKey]) {
      symptomScore += SYMPTOM_WEIGHTS[symptomKey];
    } else {
      // Default weight for unlisted symptoms
      symptomScore += 0.1;
    }
  }

  riskScore += Math.min(symptomScore, 0.7);

  // Age adjustment
  if (healthData.ageGroup) {
    if (healthData.ageGroup.includes("65+")) {
      riskScore += 0.2;
      factors.push("advanced age");
    } else if (healthData.ageGroup.includes("51-65")) {
      riskScore += 0.1;
    }
  }

  // Normalize risk score (0-1)
  riskScore = Math.min(riskScore, 1);

  // Determine risk level
  let riskLevel: "low" | "medium" | "high";
  if (riskScore < 0.3) {
    riskLevel = "low";
  } else if (riskScore < 0.7) {
    riskLevel = "medium";
  } else {
    riskLevel = "high";
  }

  // Calculate confidence based on data completeness
  let confidence = 0.7; // Base confidence
  
  const vitalSigns = [
    healthData.temperature,
    healthData.heartRate,
    healthData.bloodOxygen,
  ].filter(Boolean).length;
  
  confidence += (vitalSigns / 3) * 0.25;
  
  if (reportedSymptoms.length > 0) {
    confidence += 0.05;
  }

  confidence = Math.min(confidence, 0.99);

  // Generate recommendations
  const recommendations = generateRecommendations(riskLevel, factors, healthData);

  return {
    riskScore: Math.round(riskScore * 100) / 100,
    riskLevel,
    confidence: Math.round(confidence * 100) / 100,
    recommendations,
  };
}

function generateRecommendations(
  riskLevel: "low" | "medium" | "high",
  factors: string[],
  healthData: HealthFormData
): string[] {
  const recommendations = [];

  switch (riskLevel) {
    case "high":
      recommendations.push("Seek immediate medical attention");
      recommendations.push("Consider visiting emergency room or urgent care");
      recommendations.push("Monitor symptoms closely");
      break;
    case "medium":
      recommendations.push("Contact your healthcare provider");
      recommendations.push("Monitor symptoms for changes");
      recommendations.push("Consider telehealth consultation");
      break;
    case "low":
      recommendations.push("Rest and stay hydrated");
      recommendations.push("Monitor symptoms for changes");
      recommendations.push("Consider over-the-counter remedies if appropriate");
      break;
  }

  // Specific recommendations based on symptoms
  if (factors.some(f => f.includes("temperature"))) {
    recommendations.push("Take fever-reducing medication as needed");
  }

  if (factors.some(f => f.includes("oxygen"))) {
    recommendations.push("Avoid strenuous activity");
  }

  if (healthData.symptoms?.some(s => s.toLowerCase().includes("cough"))) {
    recommendations.push("Stay hydrated and consider throat lozenges");
  }

  return recommendations;
}
