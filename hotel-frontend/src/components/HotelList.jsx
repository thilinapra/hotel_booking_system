import React, { useEffect, useState } from "react";
import { getHotels, deleteHotel } from "../api";
import "./styles.css";

function HotelList() {
  const [hotels, setHotels] = useState([]);

  const fetchHotels = async () => {
    const res = await getHotels();
    setHotels(res.data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hotel?")) {
      await deleteHotel(id);
      fetchHotels();
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  return (
    <div className="page fade-in">
      <h2 style={{ marginBottom: "25px", fontSize: "32px", fontWeight: "700" }}>
        🏨 Hotel Management
      </h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Hotel Name</th>
              <th>Location</th>
              <th>Total Rooms</th>
              <th style={{ textAlign: "center" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {hotels.map((hotel) => (
              <tr key={hotel.id}>
                <td>{hotel.id}</td>
                <td>{hotel.name}</td>
                <td>{hotel.location}</td>
                <td>{hotel.total_rooms}</td>
                <td style={{ textAlign: "center" }}>
                  <button
                    className="btn btn-secondary"
                    style={{
                      background: "#ef4444",
                      color: "#fff",
                      padding: "10px 16px",
                      borderRadius: "10px",
                    }}
                    onClick={() => handleDelete(hotel.id)}
                  >
                    Delete ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {hotels.length === 0 && (
          <p style={{ marginTop: "20px", textAlign: "center", color: "#888" }}>
            No hotels found.
          </p>
        )}
      </div>
    </div>
  );
}

export default HotelList;
