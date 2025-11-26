import React, { useEffect, useState } from 'react';
import { getBookings, deleteBooking } from '../api';

function BookingList() {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await getBookings();
    setBookings(res.data);
  };

  const handleDelete = async (id) => {
    await deleteBooking(id);
    fetchBookings();
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div>
      <h2>Booking List</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Guest Name</th>
            <th>Hotel</th>
            <th>Check-In</th>
            <th>Check-Out</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(booking => (
            <tr key={booking.id}>
              <td>{booking.id}</td>
              <td>{booking.guest_name}</td>
              <td>{booking.hotel_name}</td> {/* Assuming your serializer includes hotel name */}
              <td>{booking.check_in}</td>
              <td>{booking.check_out}</td>
              <td>
                <button onClick={() => handleDelete(booking.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookingList;
