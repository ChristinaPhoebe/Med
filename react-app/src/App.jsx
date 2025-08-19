import { Routes, Route, BrowserRouter,Navigate } from "react-router-dom";
import Home from "./components/Home";
import Auth from "./components/Auth";
import DocProfile from "./components/DocProfile"; 
import Verification from "./components/Verification" 
import PatientProfile from "./components/PatientProfile";
import Appointments from "./components/Appointments";
import BookAppointments from "./components/BookAppointments";
import DashBoard from "./components/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/home" element={<Home />} />
       <Route path="/doctor/profile" element={<DocProfile />} />
       <Route path="/Verification" element={<Verification/>} />
       <Route path="/patient/profile" element={<PatientProfile />} />
       <Route path="/Appointments" element={<Appointments />} />
       <Route path="/BookAppointments" element={<BookAppointments />} />
       <Route path="/Dashboard" element={<DashBoard />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;