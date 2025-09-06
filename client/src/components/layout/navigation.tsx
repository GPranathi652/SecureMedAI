import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function Navigation() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/login");
  };

  return (
    <nav className="bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="medical-gradient w-8 h-8 rounded-lg flex items-center justify-center">
              <i className="fas fa-shield-heart text-white text-sm"></i>
            </div>
            <span className="text-xl font-semibold text-foreground" data-testid="text-app-name">
              SecureMed
            </span>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">
              Privacy-First Healthcare AI
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <i className="fas fa-lock text-primary"></i>
              <span>End-to-End Encrypted</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-user-circle text-muted-foreground mr-2"></i>
              <span className="text-sm text-muted-foreground" data-testid="text-username">
                {user?.username || "User"}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                data-testid="button-logout"
                className="text-muted-foreground hover:text-foreground"
              >
                <i className="fas fa-sign-out-alt mr-2"></i>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
