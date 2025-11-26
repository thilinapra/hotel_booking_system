import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

// Hotels
export const getHotels = () => axios.get(`${API_URL}/hotels/`);
export const createHotel = (data) => axios.post(`${API_URL}/hotels/`, data);
export const updateHotel = (id, data) => axios.put(`${API_URL}/hotels/${id}/`, data);
export const deleteHotel = (id) => axios.delete(`${API_URL}/hotels/${id}/`);

// Bookings
export const getBookings = () => axios.get(`${API_URL}/bookings/`);
export const createBooking = (data) => axios.post(`${API_URL}/bookings/`, data);
export const updateBooking = (id, data) => axios.put(`${API_URL}/bookings/${id}/`, data);
export const deleteBooking = (id) => axios.delete(`${API_URL}/bookings/${id}/`);
