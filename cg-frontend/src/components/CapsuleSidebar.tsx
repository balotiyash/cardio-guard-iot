import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Home, History, User, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const patientMenuItems = [
  { icon: Home, label: "Home", path: "/patient/dashboard" },
  { icon: History, label: "History", path: "/patient/history" },
  { icon: User, label: "Profile", path: "/patient/profile" },
  { icon: Settings, label: "Settings", path: "/patient/settings" },
];

const doctorMenuItems = [
  { icon: Home, label: "Home", path: "/doctor/dashboard" },
  { icon: User, label: "Profile", path: "/doctor/profile" },
  { icon: Settings, label: "Settings", path: "/doctor/settings" },
];

interface CapsuleSidebarProps {
  userRole?: "patient" | "doctor";
}

export const CapsuleSidebar = ({ userRole = "patient" }: CapsuleSidebarProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();
  const menuItems = userRole === "doctor" ? doctorMenuItems : patientMenuItems;

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("userRole");
    localStorage.removeItem("patientData");
    toast.success("Logged out successfully");
    navigate("/auth");
  };

  return (
    <>
      {/* 🌐 Desktop Sidebar */}
      <div
        className={cn(
          "hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 bg-gradient-primary shadow-strong",
          "transition-all duration-500 ease-out overflow-hidden rounded-full",
          isExpanded
            ? "w-56 h-[420px] px-5 py-10"
            : "w-16 h-[420px] px-0 py-10 items-center justify-center"
        )}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <nav  
          className={cn(
            "flex flex-col gap-4 w-full h-full justify-center transition-all duration-500",
            isExpanded ? "items-start" : "items-center"
          )}
        >
          {menuItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-lg transition-all duration-300 w-full",
                  "text-white/80 hover:text-white hover:bg-white/20",
                  isActive && "bg-white/30 text-white font-medium",
                  isExpanded ? "px-8 py-2.5" : "px-5 py-2.5"
                )
              }
              style={{
                transitionDelay: isExpanded ? `${index * 30}ms` : '0ms'
              }}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span
                className={cn(
                  "whitespace-nowrap transition-all duration-300",
                  isExpanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                )}
                style={{
                  transitionDelay: isExpanded ? '100ms' : '0ms',
                  width: isExpanded ? 'auto' : '0',
                  overflow: 'hidden'
                }}
              >
                {item.label}
              </span>
            </NavLink>
          ))}

         <button
  onClick={handleLogout}
  className={cn(
    "flex items-center gap-3 rounded-lg transition-all duration-300 mt-2 w-full",
    "text-white hover:text-red-100 hover:bg-red-500", // 🔥 red accent
    isExpanded ? "px-3 py-2.5" : "px-5 py-2.5"
  )}
  style={{
    transitionDelay: isExpanded ? `${menuItems.length * 30}ms` : "0ms",
  }}
>
  <LogOut className="h-5 w-5 flex-shrink-0" />
  <span
    className={cn(
      "whitespace-nowrap transition-all duration-300",
      isExpanded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
    )}
    style={{
      transitionDelay: isExpanded ? "100ms" : "0ms",
      width: isExpanded ? "auto" : "0",
      overflow: "hidden",
    }}
  >
    Logout
  </span>
</button>

        </nav>
      </div>

      {/* 📱 Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-primary shadow-strong">
        <nav className="flex justify-around items-center h-16 px-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-lg transition-all duration-200 min-w-[60px]",
                  "text-white/80 hover:text-white hover:bg-white/20",
                  isActive && "bg-white/30 text-white font-medium"
                )
              }
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              <span className="text-[10px]">{item.label}</span>
            </NavLink>
          ))}

          <button
            onClick={handleLogout}
            className="flex flex-col items-center justify-center gap-1 px-2 py-1.5 rounded-lg transition-all duration-200 min-w-[60px] text-white/80 hover:text-white hover:bg-white/20"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            <span className="text-[10px]">Logout</span>
          </button>
        </nav>
      </div>
    </>
  );
};