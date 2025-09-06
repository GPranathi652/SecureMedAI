import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import Navigation from "@/components/layout/navigation";
import HealthAssessmentForm from "@/components/forms/health-assessment-form";
import RiskAssessmentCard from "@/components/dashboard/risk-assessment-card";
import PrivacyInfoCard from "@/components/dashboard/privacy-info-card";
import ProcessingStatusCard from "@/components/dashboard/processing-status-card";
import AssessmentHistory from "@/components/dashboard/assessment-history";

export default function Dashboard() {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/login");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-spinner fa-spin text-2xl text-primary mb-4"></i>
          <p className="text-muted-foreground">Loading SecureMed...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="text-page-title">
            Patient Health Assessment
          </h1>
          <p className="text-lg text-muted-foreground mb-4">
            Secure, AI-powered triage system with privacy-preserving technology
          </p>
          
          {/* Privacy Features Banner */}
          <div className="glass-effect border border-border rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <i className="fas fa-shield-alt text-white"></i>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2">Your Privacy is Protected</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-key text-primary"></i>
                    <span>AES-256 Encryption</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-user-secret text-primary"></i>
                    <span>Differential Privacy ML</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-database text-primary"></i>
                    <span>Secure Local Processing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Health Assessment Form */}
          <div className="lg:col-span-2">
            <HealthAssessmentForm />
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <RiskAssessmentCard />
            <PrivacyInfoCard />
            <ProcessingStatusCard />
          </div>
        </div>

        {/* Assessment History */}
        <div className="mt-8">
          <AssessmentHistory />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="medical-gradient w-8 h-8 rounded-lg flex items-center justify-center">
                  <i className="fas fa-shield-heart text-white text-sm"></i>
                </div>
                <span className="text-lg font-semibold text-foreground">SecureMed</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Privacy-preserving healthcare AI technology that protects your sensitive health information while providing accurate triage assessments.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Privacy & Security</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <i className="fas fa-lock text-primary"></i>
                  <span>End-to-end encryption</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-user-secret text-primary"></i>
                  <span>Differential privacy</span>
                </div>
                <div className="flex items-center space-x-2">
                  <i className="fas fa-shield-alt text-primary"></i>
                  <span>HIPAA compliant</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-foreground mb-4">Important Notice</h4>
              <p className="text-xs text-muted-foreground">
                This application is for informational and demonstration purposes only. 
                Always consult with qualified healthcare professionals for medical advice. 
                In emergency situations, call 911 immediately.
              </p>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-6 flex justify-between items-center">
            <div className="text-sm text-muted-foreground">
              © 2024 SecureMed. Built with privacy-first principles.
            </div>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>HIPAA Notice</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
