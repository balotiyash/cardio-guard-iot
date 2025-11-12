import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem("isAuthenticated");
    const patientData = localStorage.getItem("patientData");
    
    if (isAuthenticated && patientData) {
      navigate("/patient/dashboard");
    } else {
      navigate("/auth");
    }
  }, [navigate]);

  return null;
};

export default Index;
