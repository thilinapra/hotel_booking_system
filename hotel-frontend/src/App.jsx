import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HotelList from './components/HotelList';
import HotelForm from './components/HotelForm';
import BookingList from './components/BookingList';
import BookingForm from './components/BookingForm';
import Navbar from "./components/Navbar";


function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        
      </div>
        <Routes>
          <Route path="/" element={<HotelList />} />
          <Route path="/add-hotel" element={<HotelForm />} />
          <Route path="/bookings" element={<BookingList />} />
          <Route path="/add-booking" element={<BookingForm />} />
        </Routes>
      
    </Router>
  );
}

export default App;
