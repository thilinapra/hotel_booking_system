import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./styles.css";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-logo">HotelSystem</div>

      <ul className="nav-links">
        <li className={location.pathname === "/" ? "active" : ""}>
          <Link to="/">Hotels</Link>
        </li>
        <li className={location.pathname === "/add-hotel" ? "active" : ""}>
          <Link to="/add-hotel">Add Hotel</Link>
        </li>
        <li className={location.pathname === "/bookings" ? "active" : ""}>
          <Link to="/bookings">Bookings</Link>
        </li>
        <li className={location.pathname === "/add-booking" ? "active" : ""}>
          <Link to="/add-booking">Add Booking</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
