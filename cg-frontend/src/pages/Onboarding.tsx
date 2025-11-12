import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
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

const Onboarding = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [hospital, setHospital] = useState("");
  const [doctor, setDoctor] = useState("");

  const generatePatientId = () => {
    return `CG${Date.now().toString().slice(-8)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !age || !gender || !hospital || !doctor) {
      toast.error("Please fill in all fields");
      return;
    }

    const patientId = generatePatientId();
    const patientData = {
      name,
      age,
      gender,
      hospital,
      doctor,
      patientId,
    };

    localStorage.setItem("patientData", JSON.stringify(patientData));
    toast.success("Profile created successfully!");
    navigate("/patient/dashboard");
  };

  const availableDoctors = hospital ? doctorsByHospital[hospital] || [] : [];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary to-background p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <Card className="w-full max-w-2xl shadow-strong">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="p-2 rounded-full bg-gradient-primary">
              <Heart className="h-6 w-6 text-white" fill="white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              CardioGuard
            </h1>
          </div>
          <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
          <CardDescription>
            Please provide your details to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="30"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select value={gender} onValueChange={setGender} required>
                <SelectTrigger id="gender">
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hospital">Hospital</Label>
              <Select value={hospital} onValueChange={(value) => {
                setHospital(value);
                setDoctor(""); // Reset doctor when hospital changes
              }} required>
                <SelectTrigger id="hospital">
                  <SelectValue placeholder="Select hospital" />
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

            {hospital && (
              <div className="space-y-2">
                <Label htmlFor="doctor">Doctor</Label>
                <Select value={doctor} onValueChange={setDoctor} required>
                  <SelectTrigger id="doctor">
                    <SelectValue placeholder="Select doctor" />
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

            <Button type="submit" className="w-full bg-gradient-primary hover:opacity-90">
              Complete Setup
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Onboarding;
