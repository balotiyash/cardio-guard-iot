import { useState } from "react";
import { DoctorLayout } from "@/components/DoctorLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Activity, Download } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

// Mock data
const arrhythmiaData = [
  { name: "Normal Sinus", value: 45, color: "hsl(var(--primary))" },
  { name: "Atrial Fibrillation", value: 25, color: "hsl(var(--accent))" },
  { name: "Ventricular Tachycardia", value: 15, color: "hsl(220 70% 50%)" },
  { name: "Bradycardia", value: 10, color: "hsl(280 60% 50%)" },
  { name: "Other", value: 5, color: "hsl(140 60% 50%)" },
];

const mockPatients = [
  {
    id: "P001",
    name: "John Doe",
    age: 45,
    gender: "Male",
    lastVisit: "2024-01-15",
    detectedArrhythmia: "Atrial Fibrillation",
    avgHeartRate: 85,
    signalQuality: "Good",
  },
  {
    id: "P002",
    name: "Jane Smith",
    age: 52,
    gender: "Female",
    lastVisit: "2024-01-14",
    detectedArrhythmia: "Normal Sinus",
    avgHeartRate: 72,
    signalQuality: "Excellent",
  },
  {
    id: "P003",
    name: "Robert Johnson",
    age: 38,
    gender: "Male",
    lastVisit: "2024-01-13",
    detectedArrhythmia: "Bradycardia",
    avgHeartRate: 55,
    signalQuality: "Good",
  },
  {
    id: "P004",
    name: "Emily Davis",
    age: 61,
    gender: "Female",
    lastVisit: "2024-01-12",
    detectedArrhythmia: "Ventricular Tachycardia",
    avgHeartRate: 120,
    signalQuality: "Good",
  },
];

const Dashboard = () => {
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);

  const handleExportData = () => {
    const dataStr = JSON.stringify(selectedPatient, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `patient_${selectedPatient?.id}_data.json`;
    link.click();
  };

  return (
    <DoctorLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Doctor Dashboard
          </h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Monitor and manage your patients' cardiac health
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-gradient-card border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
              <Users className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{mockPatients.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Active patients</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-accent/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Arrhythmias Detected</CardTitle>
              <Activity className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">
                {mockPatients.filter(p => p.detectedArrhythmia !== "Normal Sinus").length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Requiring attention</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg Heart Rate</CardTitle>
              <Activity className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {Math.round(mockPatients.reduce((acc, p) => acc + p.avgHeartRate, 0) / mockPatients.length)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">BPM across patients</p>
            </CardContent>
          </Card>
        </div>

        {/* Arrhythmia Distribution */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Arrhythmia Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={arrhythmiaData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {arrhythmiaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Patient List */}
        <Card className="bg-gradient-card">
          <CardHeader>
            <CardTitle className="text-lg md:text-xl">Patient List</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockPatients.map((patient) => (
                <div
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className="p-4 rounded-lg border border-border hover:border-primary/50 bg-card cursor-pointer transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{patient.name}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                          {patient.id}
                        </span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {patient.age} years • {patient.gender} • Last visit: {patient.lastVisit}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm px-3 py-1 rounded-full ${
                        patient.detectedArrhythmia === "Normal Sinus"
                          ? "bg-primary/10 text-primary"
                          : "bg-accent/10 text-accent"
                      }`}>
                        {patient.detectedArrhythmia}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Patient Details Modal */}
        {selectedPatient && (
          <Card className="bg-gradient-card border-primary/30 shadow-strong">
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-lg md:text-xl">
                  Patient Details: {selectedPatient.name}
                </CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedPatient(null)}
                  className="w-full sm:w-auto"
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Patient Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">Patient ID</p>
                  <p className="font-semibold text-foreground">{selectedPatient.id}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Age</p>
                  <p className="font-semibold text-foreground">{selectedPatient.age} years</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Gender</p>
                  <p className="font-semibold text-foreground">{selectedPatient.gender}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Last Visit</p>
                  <p className="font-semibold text-foreground">{selectedPatient.lastVisit}</p>
                </div>
              </div>

              {/* ECG Data Section */}
              <div className="space-y-3">
                <h3 className="font-semibold text-foreground">ECG Analysis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Detected Arrhythmia</p>
                    <p className={`text-lg font-bold ${
                      selectedPatient.detectedArrhythmia === "Normal Sinus"
                        ? "text-primary"
                        : "text-accent"
                    }`}>
                      {selectedPatient.detectedArrhythmia}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Average Heart Rate</p>
                    <p className="text-lg font-bold text-primary">{selectedPatient.avgHeartRate} BPM</p>
                  </div>
                  <div className="p-4 rounded-lg bg-card border border-border">
                    <p className="text-xs text-muted-foreground mb-1">Signal Quality</p>
                    <p className="text-lg font-bold text-primary">{selectedPatient.signalQuality}</p>
                  </div>
                </div>

                {/* Mock ECG Graph */}
                <div className="p-6 rounded-lg bg-card border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-4">ECG Recording (Arrhythmia Detected)</p>
                  <div className="h-40 flex items-center justify-center bg-background/50 rounded border border-border">
                    <p className="text-sm text-muted-foreground">ECG waveform visualization</p>
                  </div>
                </div>

                {/* Export Button */}
                <Button
                  onClick={handleExportData}
                  className="w-full bg-gradient-primary hover:opacity-90"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export Patient Data
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DoctorLayout>
  );
};

export default Dashboard;
