import { DoctorLayout } from "@/components/DoctorLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Settings = () => {
  return (
    <DoctorLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Settings</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Configure your preferences
          </p>
        </div>

        <Card className="bg-gradient-card shadow-strong">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Doctor Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Settings coming soon...</p>
          </CardContent>
        </Card>
      </div>
    </DoctorLayout>
  );
};

export default Settings;
