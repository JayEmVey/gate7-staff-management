import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchStatus = async () => {
      const res = await axios.get('http://localhost:5000/api/checkin/status', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setStatus(res.data);
    };
    fetchStatus();
  }, []);

  const handleCheckIn = async () => {
    await axios.post('http://localhost:5000/api/checkin/checkin', {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    window.location.reload();
  };

  const handleCheckOut = async () => {
    await axios.put('http://localhost:5000/api/checkin/checkout', {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    window.location.reload();
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {!status ? (
        <button onClick={handleCheckIn}>Check In</button>
      ) : !status.checkOutTime ? (
        <button onClick={handleCheckOut}>Check Out</button>
      ) : (
        <p>Checked out today</p>
      )}
      <a href="/schedule">View Schedule</a>
    </div>
  );
};

export default Dashboard;
