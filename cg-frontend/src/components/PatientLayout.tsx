import { ReactNode, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CapsuleSidebar } from "./CapsuleSidebar";
import { ThemeToggle } from "./ThemeToggle";
import { Heart } from "lucide-react";

interface PatientLayoutProps {
  children: ReactNode;
}

export const PatientLayout = ({ children }: PatientLayoutProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    if (!isAuthenticated) {
      navigate("/auth");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <CapsuleSidebar userRole="patient" />
      
      <header className="fixed top-0 left-0 right-0 h-16 bg-card border-b border-border z-40 px-4 md:px-6 flex items-center justify-between shadow-soft">
        <div className="flex items-center gap-2 md:ml-16">
         
            <img
        src="/heartbeat.png"
        alt="Heartbeat"
        className="h-7 w-7 md:h-9 md:w-9 object-contain"
      />
          
          <h1 className="text-lg md:text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            CardioGuard
          </h1>
        </div>
        
        <ThemeToggle />
      </header>
      
      <main className="pt-20 pb-6 px-4 md:pl-24 md:pr-6">
        {children}
      </main>
    </div>
  );
};
