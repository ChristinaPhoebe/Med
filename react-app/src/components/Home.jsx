import React from "react";
import DashBoard from "./Dashboard";
 
function Home(){
    console.log("Home page loaded");
    const userData=JSON.parse(localStorage.getItem("userData")) || {};
    console.log("Loaded userData in Home:", userData);
    return(
        <DashBoard>
            <h2>Welcome, {userData?.name || userData?.role ||"User"}</h2>
            <p>This is your Dashboard. Use sidebar to navigate.</p>
        </DashBoard>
    )
}
export default Home;