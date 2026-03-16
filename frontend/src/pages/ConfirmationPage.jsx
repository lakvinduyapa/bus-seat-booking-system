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
      <div className="app-shell">
        <div className="page-container">
          <div className="card">
            <h2>Loading booking details...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="app-shell">
        <div className="page-container">
          <div className="card">
            <h2>Booking not found</h2>
            <Link to="/booking">Go Back to Booking</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="page-container">
        <div className="ticket-card">
          <div className="ticket-header">
            <h1 style={{ margin: 0 }}>Booking Confirmed</h1>
            <p style={{ margin: "8px 0 0" }}>
              Your seat has been booked successfully.
            </p>
          </div>

          <div className="ticket-body">
            <p className="status-success">Confirmation generated successfully.</p>

            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-item-label">Booking ID</span>
                <span className="summary-item-value">{booking.bookingId}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Passenger Name</span>
                <span className="summary-item-value">{booking.passengerName}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Phone Number</span>
                <span className="summary-item-value">{booking.phoneNumber}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Seat Number</span>
                <span className="summary-item-value">{booking.seatNumber}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Route Number</span>
                <span className="summary-item-value">{booking.routeNumber}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Route</span>
                <span className="summary-item-value">
                  {booking.routeFrom} → {booking.routeTo}
                </span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Travel Date</span>
                <span className="summary-item-value">{booking.travelDate}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Travel Time</span>
                <span className="summary-item-value">{booking.travelTime}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Bus Number</span>
                <span className="summary-item-value">{booking.busNumber}</span>
              </div>
              <div className="summary-item">
                <span className="summary-item-label">Status</span>
                <span className="summary-item-value">{booking.status}</span>
              </div>
            </div>
          </div>

          <div className="ticket-actions">
            <Link to="/booking" className="btn btn-primary">
              Book Another Seat
            </Link>
            <Link to="/" className="btn btn-secondary">
              Back to Home
            </Link>
            <Link to="/admin-login" className="btn btn-dark">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;