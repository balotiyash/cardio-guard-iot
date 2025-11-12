import { ReactNode } from "react";
import { Heart } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { CapsuleSidebar } from "./CapsuleSidebar";

interface DoctorLayoutProps {
  children: ReactNode;
}

export const DoctorLayout = ({ children }: DoctorLayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      <CapsuleSidebar userRole="doctor" />
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 md:px-8 py-3 md:ml-16">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-full bg-gradient-primary">
              <Heart className="h-5 w-5 md:h-6 md:w-6 text-white" fill="white" />
            </div>
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CardioGuard
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-20 px-4 md:px-8 md:ml-16 pb-4 mb-20 md:mb-0">
        {children}
      </main>
    </div>
  );
};
