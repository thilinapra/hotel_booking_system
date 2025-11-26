import React, { useState } from 'react';
import { createHotel } from '../api';
import { useNavigate } from 'react-router-dom';

function HotelForm() {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [totalRooms, setTotalRooms] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createHotel({ name, location, total_rooms: totalRooms });
    navigate('/');
  };

  return (
    <div>
      <h2>Add Hotel</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
        <input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} required />
        <input placeholder="Total Rooms" type="number" value={totalRooms} onChange={e => setTotalRooms(e.target.value)} required />
        <button type="submit">Add Hotel</button>
      </form>
    </div>
  );
}

export default HotelForm;
