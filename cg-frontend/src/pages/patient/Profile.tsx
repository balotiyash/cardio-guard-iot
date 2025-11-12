import { useState, useEffect } from "react";
import { PatientLayout } from "@/components/PatientLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User } from "lucide-react";
import { toast } from "sonner";

const hospitals = [
  { id: "1", name: "City General Hospital" },
  { id: "2", name: "Memorial Medical Center" },
  { id: "3", name: "St. Mary's Healthcare" },
  { id: "4", name: "University Hospital" },
];

const doctorsByHospital: Record<string, Array<{ id: string; name: string }>> = {
  "1": [
    { id: "d1", name: "Dr. Sarah Johnson" },
    { id: "d2", name: "Dr. Michael Chen" },
    { id: "d3", name: "Dr. Emily Rodriguez" },
  ],
  "2": [
    { id: "d4", name: "Dr. James Wilson" },
    { id: "d5", name: "Dr. Lisa Anderson" },
  ],
  "3": [
    { id: "d6", name: "Dr. Robert Taylor" },
    { id: "d7", name: "Dr. Jennifer Lee" },
  ],
  "4": [
    { id: "d8", name: "Dr. David Martinez" },
    { id: "d9", name: "Dr. Maria Garcia" },
  ],
};

const Profile = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [hospital, setHospital] = useState("");
  const [doctor, setDoctor] = useState("");
  const [patientId, setPatientId] = useState("");

  useEffect(() => {
    const storedData = localStorage.getItem("patientData");
    if (storedData) {
      const data = JSON.parse(storedData);
      setName(data.name);
      setAge(data.age);
      setGender(data.gender);
      setHospital(data.hospital);
      setDoctor(data.doctor);
      setPatientId(data.patientId);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updatedData = {
      name,
      age,
      gender,
      hospital,
      doctor,
      patientId,
    };

    localStorage.setItem("patientData", JSON.stringify(updatedData));
    toast.success("Profile updated successfully!");
  };

  const availableDoctors = hospital ? doctorsByHospital[hospital] || [] : [];

  return (
    <PatientLayout>
      <div className="space-y-4 sm:space-y-6 max-w-3xl mx-auto px-4 sm:px-6 mb-20 md:mb-0">
        <Card className="shadow-medium bg-gradient-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base sm:text-lg md:text-xl">
              <User className="h-4 w-4 sm:h-5 sm:w-5" />
              Profile Settings
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm">
              Manage your personal information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              
              {/* Patient ID */}
              <div className="space-y-2">
                <Label htmlFor="patientId" className="text-sm sm:text-base">Patient ID</Label>
                <Input
                  id="patientId"
                  value={patientId}
                  disabled
                  className="font-mono bg-muted text-sm sm:text-base"
                />
                <p className="text-xs text-muted-foreground">Patient ID cannot be changed</p>
              </div>

              {/* Name & Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm sm:text-base">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="text-sm sm:text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="text-sm sm:text-base">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                    className="text-sm sm:text-base"
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender" className="text-sm sm:text-base">Gender</Label>
                <Select value={gender} onValueChange={setGender} required>
                  <SelectTrigger id="gender" className="text-sm sm:text-base">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Hospital */}
              <div className="space-y-2">
                <Label htmlFor="hospital" className="text-sm sm:text-base">Hospital</Label>
                <Select
                  value={hospital}
                  onValueChange={(value) => {
                    setHospital(value);
                    setDoctor("");
                  }}
                  required
                >
                  <SelectTrigger id="hospital" className="text-sm sm:text-base">
                    <SelectValue placeholder="Select Hospital" />
                  </SelectTrigger>
                  <SelectContent>
                    {hospitals.map((h) => (
                      <SelectItem key={h.id} value={h.id}>
                        {h.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Doctor */}
              {hospital && (
                <div className="space-y-2">
                  <Label htmlFor="doctor" className="text-sm sm:text-base">Doctor</Label>
                  <Select value={doctor} onValueChange={setDoctor} required>
                    <SelectTrigger id="doctor" className="text-sm sm:text-base">
                      <SelectValue placeholder="Select Doctor" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableDoctors.map((d) => (
                        <SelectItem key={d.id} value={d.id}>
                          {d.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-gradient-primary hover:opacity-90 text-sm sm:text-base"
              >
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </PatientLayout>
  );
};

export default Profile;
