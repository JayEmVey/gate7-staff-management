import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [date, setDate] = useState('');
  const [shift, setShift] = useState('');

  useEffect(() => {
    const fetchSchedules = async () => {
      const res = await axios.get('http://localhost:5000/api/schedule', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setSchedules(res.data);
    };
    fetchSchedules();
  }, []);

  const handleRegister = async () => {
    await axios.post('http://localhost:5000/api/schedule', { date, shift }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    window.location.reload();
  };

  const handleDayOff = async () => {
    await axios.post('http://localhost:5000/api/schedule/dayoff', { date }, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    window.location.reload();
  };

  return (
    <div>
      <h2>Schedule</h2>
      <ul>
        {schedules.map(s => <li key={s._id}>{s.date} - {s.shift}</li>)}
      </ul>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <select value={shift} onChange={(e) => setShift(e.target.value)}>
        <option value="">Select Shift</option>
        <option value="morning">Morning</option>
        <option value="afternoon">Afternoon</option>
        <option value="evening">Evening</option>
      </select>
      <button onClick={handleRegister}>Register Shift</button>
      <button onClick={handleDayOff}>Request Day Off</button>
    </div>
  );
};

export default Schedule;
