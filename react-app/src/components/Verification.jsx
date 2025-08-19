import React from "react"
import DashBoard from "./Dashboard";
import { SignatureKind } from "typescript";

function Verification(){
   return(
    <DashBoard>
         <h2>VERIFICATION</h2>
         <p>Kindly fill out the details and add proofs to get verified.</p>
         <form>
            <div style={group}><label>Name:</label><br/><input type="text" placeholder="Name"/></div>
            <div style={group}><label>Phone Number:</label><br/><input type="tel" placeholder="Phone number"/></div>
            <div style={group}><label>Email:</label><br/><input type="email" placeholder="email"/></div>
            <div style={group}><label>Medical Licence Number</label><br/><input type="number" placeholder="enter number"/></div>
            <div style={group}><label>Years of Experience:</label><br/><input type="number" placeholder="enter no.of yrs"/></div>
            <div style={group}><label>Graduated Institution:</label><br/><input type="text" placeholder="enter name"/></div>
            <div style={group}><label>Proof1:</label><input type="file" placeholder="proof"/></div>   
            <div style={group}><label>Proof2:</label><input type="file" placeholder="proof"/></div>
            <div style={group}><label>Proof3:</label><input type="file" placeholder="proof"/></div>
            <div style={group}><label>Proof4:</label><input type="file" placeholder="proof"/></div>
            <div style={group}><label>Proof5:</label><input type="file" placeholder="proof"/></div>
            <button onClick={() => alert("details submitted successfully for verification")}>submit details</button>
         </form>
    </DashBoard>
   )
}
const group={
      marginBottom:"15px"
}
export default Verification;