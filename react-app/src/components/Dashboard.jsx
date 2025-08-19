import React from "react";
import {useNavigate} from "react-router-dom";

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    height: "100vh",
    display: "flex",
    flexDirection: "column"
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "blue",
    color: "white",
    padding: "10px 20px"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  logoutBtn: {
    backgroundColor: "red",
    border: "none",
    color: "white",
    padding: "8px 16px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  body: {
    display: "flex",
    flex: 1
  },
  sidebar: {
    width: "200px",
    backgroundColor: "lightgrey",
    padding: "20px",
    borderRight: "1px solid #ccc"
  },
  sideTitle: {
    fontWeight: "bold",
    marginBottom: "15px"
  },
  sideBtn: {
    display: "block",
    backgroundColor: "transparent",
    border: "none",
    textAlign: "left",
    padding: "10px 0",
    fontSize: "16px",
    color: "black",
    cursor: "pointer",
    width: "100%"
  },
  content: {
    flex: 1,
    padding: "40px"
  }
};

function DashBoard({children}){
    const navigate = useNavigate();
    const userData=JSON.parse(localStorage.getItem("userData")) || {role:"", name:""};
    const handleNav=(route)=>navigate(route);
    const handleLogOut=()=>{
        localStorage.removeItem("userData");
        navigate("/login");
    };
     return(
            <div style={styles.page}>
                <div style={styles.navbar}>
                    <div style={styles.logo}>Med</div>
                    <button style={styles.logoutBtn} onClick={handleLogOut}>Logout</button>
                </div>
                <div style={styles.body}>
                    <div style={styles.sidebar}>
                        <p style={styles.sideTitle}>DashBoard</p>
                            <button style={styles.sideBtn} onClick={()=>handleNav("/")}>Home</button>
                            <button style={styles.sideBtn}onClick={()=>handleNav(userData.role==="Doctor"? "/doctor/profile" : "/patient/profile")}>Profile</button>
                            <button style={styles.sideBtn}onClick={()=>handleNav(userData.role==="Doctor"? "/Appointments" : "/BookAppointments")}>Appointments</button>
                    </div>
                    <div style={styles.content}>{children}</div>
                    </div>
                    </div>
     );
                
}
export default DashBoard;