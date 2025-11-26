import React, { useState, useEffect } from 'react';
import { getHotels, createBooking } from '../api';
import { useNavigate } from 'react-router-dom';

function BookingForm() {
  const [guestName, setGuestName] = useState('');
  const [hotelId, setHotelId] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  const fetchHotels = async () => {
    const res = await getHotels();
    setHotels(res.data);
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createBooking({
      guest_name: guestName,
      hotel: hotelId,
      check_in: checkIn,
      check_out: checkOut
    });
    navigate('/bookings');
  };

  return (
    <div>
      <h2>Add Booking</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Guest Name"
          value={guestName}
          onChange={(e) => setGuestName(e.target.value)}
          required
        />
        <select value={hotelId} onChange={(e) => setHotelId(e.target.value)} required>
          <option value="">Select Hotel</option>
          {hotels.map((hotel) => (
            <option key={hotel.id} value={hotel.id}>{hotel.name}</option>
          ))}
        </select>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          required
        />
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          required
        />
        <button type="submit">Add Booking</button>
      </form>
    </div>
  );
}

export default BookingForm;
