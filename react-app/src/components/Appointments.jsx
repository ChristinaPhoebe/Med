import React, { useEffect, useState } from 'react';
import DashBoard from "./Dashboard";

function AppointmentsList() {
  const [appts, setAppts] = useState([]);
  const token = localStorage.getItem('token');

  const fetchAppts = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/appointments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Fetch failed');
      const data = await res.json();
      setAppts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(()=>{ fetchAppts(); }, []);

  const updateStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (!res.ok) {
        const e = await res.json();
        throw new Error(e.message || 'Update failed');
      }
      const updated = await res.json();
      setAppts(prev => prev.map(a => a._id === updated._id ? updated : a));
    } catch (err) {
      console.error(err);
      alert('Error: ' + err.message);
    }
  };

  return (
    <DashBoard>
    <div>
      <h2>Your Appointments</h2>
      {appts.length === 0 ? <p>No appointments</p> :
        appts.map(a => (
          <div key={a._id} style={{border:'1px solid #ddd', padding:10, margin:10}}>
            <p><strong>Patient:</strong> {a.patient?.name} ({a.patient?.email})</p>
            <p><strong>Date:</strong> {new Date(a.date).toLocaleString()}</p>
            <p><strong>Reason:</strong> {a.reason}</p>
            <p><strong>Status:</strong> {a.status}</p>
            <button onClick={()=>updateStatus(a._id,'confirmed')}>Confirm</button>
            <button onClick={()=>updateStatus(a._1d,'cancelled')}>Cancel</button>
          </div>
        ))
      }
    </div>
    </DashBoard>
  );
}

export default AppointmentsList;
