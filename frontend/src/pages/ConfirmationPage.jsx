import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function ConfirmationPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooking();
  }, []);

  const fetchBooking = async () => {
    try {
      const res = await API.get(`/bookings/${id}`);
      setBooking(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load booking details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Loading booking details...</h2>
      </div>
    );
  }

  if (!booking) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Booking not found</h2>
        <Link to="/booking">Go Back to Booking</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Booking Confirmed</h1>
      <p style={{ color: "green", fontWeight: "bold" }}>
        Your seat has been booked successfully.
      </p>

      <div
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "10px",
          maxWidth: "500px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <p><strong>Booking ID:</strong> {booking.bookingId}</p>
        <p><strong>Passenger Name:</strong> {booking.passengerName}</p>
        <p><strong>Phone Number:</strong> {booking.phoneNumber}</p>
        <p><strong>Seat Number:</strong> {booking.seatNumber}</p>
        <p><strong>Route Number:</strong> {booking.routeNumber}</p>
        <p><strong>Route:</strong> {booking.routeFrom} → {booking.routeTo}</p>
        <p><strong>Travel Date:</strong> {booking.travelDate}</p>
        <p><strong>Travel Time:</strong> {booking.travelTime}</p>
        <p><strong>Bus Number:</strong> {booking.busNumber}</p>
        <p><strong>Status:</strong> {booking.status}</p>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Link to="/booking" style={{ marginRight: "20px" }}>
          Book Another Seat
        </Link>

        <Link to="/admin">Go to Admin Dashboard</Link>
      </div>
    </div>
  );
}

export default ConfirmationPage;