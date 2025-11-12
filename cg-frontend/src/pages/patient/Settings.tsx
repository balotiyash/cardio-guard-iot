import { PatientLayout } from "@/components/PatientLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  return (
    <PatientLayout>
      <div className="space-y-4 sm:space-y-6 max-w-3xl mx-auto px-4 sm:px-6 mb-20 md:mb-0">
        <Card className="shadow-medium bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg md:text-xl">
              <SettingsIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              Settings
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm md:text-base">
              Manage your application preferences
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="flex flex-col items-center justify-center text-center py-12 sm:py-16 text-muted-foreground">
              <SettingsIcon className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-4 opacity-50" />
              <p className="text-sm sm:text-base md:text-lg">
                Settings page coming soon
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </PatientLayout>
  );
};

export default Settings;
