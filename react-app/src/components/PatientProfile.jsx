import React, {useEffect, useState} from "react";
import DashBoard from "./Dashboard";

function PatientProfile(){
    console.log("Patient Profile page loaded")
    const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const userId = localStorage.getItem("userId");
        if(!userId){
            console.log("userId not found in the local Storage")
            return;
        }
        const res = await fetch(`http://localhost:5000/api/profile/${userId}`);
        const data = await res.json();
        setPatient(data);
      } catch (err) {
        console.error("Error fetching patient profile:", err);
      }
    };

    fetchPatient();
  }, []);
    if (!patient) {
    return <p>Loading patient profile...</p>;
  }
    return(
        <DashBoard>
            <h2>PATIENT PROFILE</h2>
            <div style={content}>
            <h3 style={header}>PROFILE DETAILS</h3>
            <p><strong>NAME:</strong> {patient.name}</p>
            <p><strong>E-MAIL ADDRESS:</strong> {patient.email}</p>
            <p><strong>PHONE NUMBER:</strong> {patient.phone}</p>
            </div>
                </DashBoard>
    );
}
const content={
    backgroundColor:"lightblue",
    width:"500px",
    padding:"20px",
    borderRadius:"10px"
}
const header={
    backgroundColor:"white",
    padding:"5px"
}
export default PatientProfile;