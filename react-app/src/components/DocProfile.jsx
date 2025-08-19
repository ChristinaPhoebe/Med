import React, {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import DashBoard from "./Dashboard";

function DocProfile(){
    const navigate = useNavigate();
    const [doctor, setDoctor] = useState(null);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const userId = localStorage.getItem("userId"); // from login
        const res = await fetch(`http://localhost:5000/api/profile/${userId}`);
        const data = await res.json();
        setDoctor(data);
      } catch (err) {
        console.error("Error fetching doctor profile:", err);
      }
    };

    fetchDoctor();
  }, []);

  if (!doctor) {
    return <p>Loading doctor profile...</p>;
  }
        return(
        <DashBoard>
            <h2>DOCTOR PROFILE</h2>
            <div style={content}>
            <h3 style={header}>PROFILE DETAILS</h3>
            <p><strong>NAME:</strong> Dr.{doctor.name}</p>
            <p><strong>SPECIALIZATION:</strong> {doctor.specialization}</p>
            <p><strong>E-MAIL ADDRESS:</strong> {doctor.email}</p>
            <p><strong>PHONE NUMBER:</strong> {doctor.phone}</p>
            </div>
            <p>If you are not a Med-Verified Doctor click on <strong>"verify"</strong> to get Verified</p>
            <button style={btn} onClick={()=>navigate("/Verification")}>Verifiy ☑️</button>
        </DashBoard>
)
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
const btn={
    padding:"10px"
}
export default DocProfile;