import { PatientLayout } from "@/components/PatientLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Download, Activity } from "lucide-react";

const mockHistory = [
  {
    id: 1,
    date: "2025-10-29",
    time: "14:30",
    duration: "45 min",
    avgHeartRate: 75,
    arrhythmia: "Atrial Fibrillation",
    signalQuality: "Good",
  },
  {
    id: 2,
    date: "2025-10-28",
    time: "09:15",
    duration: "60 min",
    avgHeartRate: 72,
    arrhythmia: null,
    signalQuality: "Good",
  },
  {
    id: 3,
    date: "2025-10-27",
    time: "16:45",
    duration: "30 min",
    avgHeartRate: 78,
    arrhythmia: null,
    signalQuality: "Weak",
  },
  {
    id: 4,
    date: "2025-10-26",
    time: "11:20",
    duration: "55 min",
    avgHeartRate: 71,
    arrhythmia: "Ventricular Tachycardia",
    signalQuality: "Good",
  },
];

const History = () => {
  return (
    <PatientLayout>
      <div className="space-y-4 md:space-y-6 max-w-7xl mx-auto px-3 md:px-6 mb-20 md:mb-0">
        {/* Header Card */}
        <Card className="shadow-medium bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl flex-wrap">
              <Calendar className="h-4 w-4 md:h-5 md:w-5" />
              ECG History
            </CardTitle>
            <CardDescription className="text-xs md:text-sm">
              View your previous ECG recordings
            </CardDescription>
          </CardHeader>
        </Card>

        {/* History Records */}
        <div className="space-y-3 md:space-y-4">
          {mockHistory.map((record) => (
            <Card
              key={record.id}
              className="shadow-soft hover:shadow-medium transition-shadow"
            >
              <CardContent className="pt-4 md:pt-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  {/* Left Section */}
                  <div className="space-y-3 flex-1">
                    {/* Date + Duration Row */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                      <div className="flex items-center flex-wrap gap-2 text-sm md:text-base">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{record.date}</span>
                        <span className="text-muted-foreground">{record.time}</span>
                      </div>
                      <Badge variant="outline" className="w-fit text-xs md:text-sm">
                        {record.duration}
                      </Badge>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                      {/* Heart Rate */}
                      <div>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          Avg Heart Rate
                        </p>
                        <p className="text-base md:text-lg font-semibold text-accent">
                          {record.avgHeartRate} BPM
                        </p>
                      </div>

                      {/* Signal Quality */}
                      <div>
                        <p className="text-xs md:text-sm text-muted-foreground">
                          Signal Quality
                        </p>
                        <Badge
                          variant={
                            record.signalQuality === "Good"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs md:text-sm mt-1"
                        >
                          {record.signalQuality}
                        </Badge>
                      </div>

                      {/* Arrhythmia */}
                      <div className="col-span-2 sm:col-span-1 lg:col-span-2">
                        <p className="text-xs md:text-sm text-muted-foreground">
                          Arrhythmia
                        </p>
                        {record.arrhythmia ? (
                          <Badge
                            variant="destructive"
                            className="mt-1 text-xs md:text-sm flex items-center gap-1"
                          >
                            <Activity className="h-3 w-3" />
                            {record.arrhythmia}
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-success/10 text-success border-success/20 mt-1 text-xs md:text-sm"
                          >
                            Normal
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Section (Export Button) */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full sm:w-auto self-stretch sm:self-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PatientLayout>
  );
};

export default History;
