import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { healthFormSchema, type HealthFormData } from "@shared/schema";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const symptoms = [
  { id: "fever", label: "Fever/Chills", icon: "fas fa-thermometer-half text-orange-500" },
  { id: "cough", label: "Persistent Cough", icon: "fas fa-lungs text-blue-500" },
  { id: "breathing", label: "Difficulty Breathing", icon: "fas fa-head-side-cough text-purple-500" },
  { id: "fatigue", label: "Fatigue/Weakness", icon: "fas fa-tired text-gray-500" },
  { id: "headache", label: "Headache", icon: "fas fa-head-side-virus text-red-500" },
  { id: "nausea", label: "Nausea/Vomiting", icon: "fas fa-stomach text-green-500" },
  { id: "dizziness", label: "Dizziness", icon: "fas fa-dizzy text-yellow-500" },
  { id: "pain", label: "Muscle/Joint Pain", icon: "fas fa-ache text-orange-500" },
];

export default function HealthAssessmentForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const form = useForm<HealthFormData>({
    resolver: zodResolver(healthFormSchema),
    defaultValues: {
      ageGroup: "",
      biologicalSex: "",
      temperature: undefined,
      heartRate: undefined,
      bloodOxygen: undefined,
      bloodPressureSystolic: undefined,
      bloodPressureDiastolic: undefined,
      symptoms: [],
      symptomDuration: "",
      additionalNotes: "",
      privacyMode: false,
    },
  });

  const assessmentMutation = useMutation({
    mutationFn: async (data: HealthFormData) => {
      const response = await apiRequest("POST", "/api/health/assess", data);
      return response.json();
    },
    onSuccess: (result) => {
      toast({
        title: "Assessment Complete",
        description: `Risk level: ${result.riskLevel}. Processing time: ${result.processingTime}ms`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/health/assessments"] });
    },
    onError: (error: any) => {
      toast({
        title: "Assessment Failed",
        description: error.message || "Failed to process health assessment",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: HealthFormData) => {
    const formData = { ...data, symptoms: selectedSymptoms };
    assessmentMutation.mutate(formData);
  };

  const handleSymptomChange = (symptomId: string, checked: boolean) => {
    if (checked) {
      setSelectedSymptoms([...selectedSymptoms, symptomId]);
    } else {
      setSelectedSymptoms(selectedSymptoms.filter(id => id !== symptomId));
    }
  };

  return (
    <Card className="shadow-sm border border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-card-foreground" data-testid="text-form-title">
            Health Assessment Form
          </h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <i className="fas fa-clock"></i>
            <span>~ 3 minutes</span>
          </div>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-card-foreground border-b border-border pb-2">
              Basic Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Age Group <span className="text-destructive">*</span>
                </Label>
                <Select onValueChange={(value) => form.setValue("ageGroup", value)}>
                  <SelectTrigger data-testid="select-age-group" className="form-focus">
                    <SelectValue placeholder="Select age range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="18-25">18-25 years</SelectItem>
                    <SelectItem value="26-35">26-35 years</SelectItem>
                    <SelectItem value="36-50">36-50 years</SelectItem>
                    <SelectItem value="51-65">51-65 years</SelectItem>
                    <SelectItem value="65+">65+ years</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.ageGroup && (
                  <p className="text-sm text-destructive mt-1">
                    {form.formState.errors.ageGroup.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Biological Sex <span className="text-destructive">*</span>
                </Label>
                <Select onValueChange={(value) => form.setValue("biologicalSex", value)}>
                  <SelectTrigger data-testid="select-biological-sex" className="form-focus">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.biologicalSex && (
                  <p className="text-sm text-destructive mt-1">
                    {form.formState.errors.biologicalSex.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Vital Signs Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-card-foreground border-b border-border pb-2">
              Vital Signs
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Body Temperature (°F)
                </Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="98.6"
                    step="0.1"
                    min="95"
                    max="110"
                    data-testid="input-temperature"
                    {...form.register("temperature", { valueAsNumber: true })}
                    className="form-focus pr-12"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <i className="fas fa-thermometer-half text-muted-foreground"></i>
                  </div>
                </div>
              </div>
              
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Heart Rate (BPM)
                </Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="72"
                    min="40"
                    max="200"
                    data-testid="input-heart-rate"
                    {...form.register("heartRate", { valueAsNumber: true })}
                    className="form-focus pr-12"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <i className="fas fa-heartbeat text-red-500"></i>
                  </div>
                </div>
              </div>
              
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Blood Oxygen (SpO₂%)
                </Label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="98"
                    min="70"
                    max="100"
                    data-testid="input-blood-oxygen"
                    {...form.register("bloodOxygen", { valueAsNumber: true })}
                    className="form-focus pr-12"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    <i className="fas fa-lungs text-blue-500"></i>
                  </div>
                </div>
              </div>
              
              <div>
                <Label className="block text-sm font-medium text-card-foreground mb-2">
                  Blood Pressure
                </Label>
                <div className="flex space-x-2">
                  <Input
                    type="number"
                    placeholder="120"
                    min="80"
                    max="200"
                    data-testid="input-blood-pressure-systolic"
                    {...form.register("bloodPressureSystolic", { valueAsNumber: true })}
                    className="form-focus"
                  />
                  <span className="flex items-center text-muted-foreground">/</span>
                  <Input
                    type="number"
                    placeholder="80"
                    min="50"
                    max="130"
                    data-testid="input-blood-pressure-diastolic"
                    {...form.register("bloodPressureDiastolic", { valueAsNumber: true })}
                    className="form-focus"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Symptoms Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-card-foreground border-b border-border pb-2">
              Current Symptoms
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {symptoms.map((symptom) => (
                <label
                  key={symptom.id}
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                >
                  <Checkbox
                    checked={selectedSymptoms.includes(symptom.id)}
                    onCheckedChange={(checked) => handleSymptomChange(symptom.id, checked as boolean)}
                    data-testid={`checkbox-symptom-${symptom.id}`}
                    className="form-focus"
                  />
                  <div className="flex items-center space-x-2">
                    <i className={symptom.icon}></i>
                    <span className="text-sm font-medium">{symptom.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-card-foreground border-b border-border pb-2">
              Additional Information
            </h3>
            
            <div>
              <Label className="block text-sm font-medium text-card-foreground mb-2">
                Symptom Duration
              </Label>
              <Select onValueChange={(value) => form.setValue("symptomDuration", value)}>
                <SelectTrigger data-testid="select-symptom-duration" className="form-focus">
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="<24h">Less than 24 hours</SelectItem>
                  <SelectItem value="1-3d">1-3 days</SelectItem>
                  <SelectItem value="4-7d">4-7 days</SelectItem>
                  <SelectItem value="1-2w">1-2 weeks</SelectItem>
                  <SelectItem value=">2w">More than 2 weeks</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label className="block text-sm font-medium text-card-foreground mb-2">
                Additional Notes (Optional)
              </Label>
              <Textarea
                rows={3}
                placeholder="Any additional symptoms or concerns you'd like to share..."
                data-testid="textarea-additional-notes"
                {...form.register("additionalNotes")}
                className="form-focus resize-none"
              />
            </div>
          </div>

          {/* Privacy Mode Toggle */}
          <div className="bg-muted/50 rounded-lg p-4 border border-border">
            <div className="flex items-start space-x-3">
              <Checkbox
                id="privacy-mode"
                {...form.register("privacyMode")}
                data-testid="checkbox-privacy-mode"
                className="mt-1 form-focus"
              />
              <div className="flex-1">
                <Label htmlFor="privacy-mode" className="text-sm font-medium text-card-foreground cursor-pointer">
                  Enable Homomorphic Encryption Demo
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Process your health data using encrypted computation (may increase processing time for demonstration purposes)
                </p>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              data-testid="button-submit-assessment"
              className="medical-gradient text-white px-8 py-3 hover:shadow-lg transition-all duration-200"
              disabled={assessmentMutation.isPending}
            >
              {assessmentMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Analyzing...
                </>
              ) : (
                <>
                  <i className="fas fa-stethoscope mr-2"></i>
                  Analyze Health Status
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
