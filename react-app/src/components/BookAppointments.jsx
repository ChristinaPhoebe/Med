import React, { useState } from 'react';
import DashBoard from "./Dashboard";

function BookAppointment() {
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [doctors, setDoctors]=useState([]);
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('userId');

  React.useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/doctors', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Failed to fetch doctors');
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error(err);
      alert('Error loading doctors');
    }
  };
  fetchDoctors();
}, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        console.log("sending tokens from frontend:",token);
        console.log("doctorId:",doctorId);
      const res = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ doctorId, date, reason })
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Booking failed');
      }
      const appt = await res.json();
      console.log('Booked', appt);
      alert('Appointment requested!');
    } catch (err) {
      console.error(err);
      alert('Error: ' + err.message);
    }
  };

  return (
    <DashBoard>
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
      <div style={content}>
      <p>
         <strong>DOCTOR:</strong>
         <select value={doctorId} onChange={e => setDoctorId(e.target.value)} required>
         <option value="">-- Select Doctor --</option>
         {doctors.map(doc => (
                <option key={doc._id} value={doc._id}>
                 {doc.name} ({doc.specialization})
                </option>
    ))} </select></p>
    <p><strong>DATE/TIME:</strong> <input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} required/></p>
    <p><strong>REASON:</strong> <input value={reason} onChange={e=>setReason(e.target.value)}/></p>
    </div>
    <button style={button} type="submit">Request Appointment</button>
    </form>
    </DashBoard>    
  );
}
const content={
    backgroundColor:"lightblue",
    width:"500px",
    padding:"20px",
    borderRadius:"10px"
}
const button={
    marginTop:"20px"
}
export default BookAppointment;
