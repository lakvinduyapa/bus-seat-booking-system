import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import SeatLayout from "../components/SeatLayout";
import { removeAdminToken } from "../services/auth";

function AdminPage() {
  const navigate = useNavigate();

  const [routes, setRoutes] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [routeNumber, setRouteNumber] = useState("");
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");

  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [travelTime, setTravelTime] = useState("");
  const [busNumber, setBusNumber] = useState("");
  const [totalSeats, setTotalSeats] = useState(40);

  const [reserveScheduleId, setReserveScheduleId] = useState("");
  const [reserveSeatNumber, setReserveSeatNumber] = useState("");
  const [reserveName, setReserveName] = useState("");
  const [reservePhone, setReservePhone] = useState("");
  const [reserveScheduleDetails, setReserveScheduleDetails] = useState(null);

  useEffect(() => {
    fetchRoutes();
    fetchSchedules();
    fetchBookings();
  }, []);

  const fetchRoutes = async () => {
    try {
      const res = await API.get("/routes");
      setRoutes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchSchedules = async () => {
    try {
      const res = await API.get("/schedules");
      setSchedules(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings");
      setBookings(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    removeAdminToken();
    navigate("/admin-login");
  };

  const handleCreateRoute = async (e) => {
    e.preventDefault();

    if (!routeNumber || !routeFrom || !routeTo) {
      alert("Please fill route details");
      return;
    }

    try {
      await API.post("/routes", {
        routeNumber,
        routeFrom,
        routeTo,
      });

      alert("Route created successfully");

      setRouteNumber("");
      setRouteFrom("");
      setRouteTo("");

      fetchRoutes();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create route");
    }
  };

  const handleCreateSchedule = async (e) => {
    e.preventDefault();

    if (!selectedRouteId || !travelDate || !travelTime || !busNumber || !totalSeats) {
      alert("Please fill schedule details");
      return;
    }

    try {
      await API.post("/schedules", {
        routeId: selectedRouteId,
        travelDate,
        travelTime,
        busNumber,
        totalSeats: Number(totalSeats),
      });

      alert("Schedule created successfully");

      setSelectedRouteId("");
      setTravelDate("");
      setTravelTime("");
      setBusNumber("");
      setTotalSeats(40);

      fetchSchedules();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create schedule");
    }
  };

  const handleReserveScheduleChange = async (scheduleId) => {
    setReserveScheduleId(scheduleId);
    setReserveSeatNumber("");
    setReserveScheduleDetails(null);

    if (!scheduleId) return;

    try {
      const res = await API.get(`/schedules/${scheduleId}`);
      setReserveScheduleDetails(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load schedule details");
    }
  };

  const handleReserveSeat = async (e) => {
    e.preventDefault();

    if (!reserveScheduleId || !reserveSeatNumber) {
      alert("Please select schedule and seat");
      return;
    }

    try {
      const schedule = reserveScheduleDetails;

      await API.post("/bookings/reserve", {
        passengerName: reserveName,
        phoneNumber: reservePhone,
        seatNumber: reserveSeatNumber,
        routeId: schedule.routeId._id,
        routeNumber: schedule.routeId.routeNumber,
        routeFrom: schedule.routeId.routeFrom,
        routeTo: schedule.routeId.routeTo,
        travelDate: schedule.travelDate,
        travelTime: schedule.travelTime,
        busNumber: schedule.busNumber,
        busScheduleId: schedule._id,
      });

      alert("Seat reserved successfully");

      setReserveScheduleId("");
      setReserveSeatNumber("");
      setReserveName("");
      setReservePhone("");
      setReserveScheduleDetails(null);

      fetchSchedules();
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to reserve seat");
    }
  };

  const handleCancelBooking = async (bookingId) => {
    try {
      await API.put(`/bookings/${bookingId}/cancel`);

      alert("Booking cancelled successfully");

      fetchBookings();
      fetchSchedules();

      if (reserveScheduleId) {
        handleReserveScheduleChange(reserveScheduleId);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Cancel failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h1>Admin Dashboard</h1>

        <button
          onClick={handleLogout}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            background: "#111827",
            color: "white",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      {/* CREATE ROUTE */}

      <div style={{ marginTop: "30px", border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
        <h2>Create Route</h2>

        <form onSubmit={handleCreateRoute}>
          <input
            type="text"
            placeholder="Route Number"
            value={routeNumber}
            onChange={(e) => setRouteNumber(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            type="text"
            placeholder="Route From"
            value={routeFrom}
            onChange={(e) => setRouteFrom(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            type="text"
            placeholder="Route To"
            value={routeTo}
            onChange={(e) => setRouteTo(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <button
            type="submit"
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: "8px",
              background: "#16a34a",
              color: "white",
            }}
          >
            Create Route
          </button>
        </form>
      </div>

      {/* CREATE SCHEDULE */}

      <div style={{ marginTop: "30px", border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
        <h2>Create Schedule</h2>

        <form onSubmit={handleCreateSchedule}>
          <select
            value={selectedRouteId}
            onChange={(e) => setSelectedRouteId(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          >
            <option value="">Select Route</option>

            {routes.map((route) => (
              <option key={route._id} value={route._id}>
                Route {route.routeNumber} | {route.routeFrom} → {route.routeTo}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            type="time"
            value={travelTime}
            onChange={(e) => setTravelTime(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            type="text"
            placeholder="Bus Number"
            value={busNumber}
            onChange={(e) => setBusNumber(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <input
            type="number"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
          />

          <button
            type="submit"
            style={{
              padding: "10px 16px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "white",
            }}
          >
            Create Schedule
          </button>
        </form>
      </div>

      {/* RESERVE SEAT */}

      <div style={{ marginTop: "30px", border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
        <h2>Reserve Seat</h2>

        <select
          value={reserveScheduleId}
          onChange={(e) => handleReserveScheduleChange(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
        >
          <option value="">Select Schedule</option>

          {schedules.map((schedule) => (
            <option key={schedule._id} value={schedule._id}>
              Route {schedule.routeId?.routeNumber} | {schedule.travelDate} | {schedule.travelTime}
            </option>
          ))}
        </select>

        {reserveScheduleDetails && (
          <>
            <SeatLayout
              bookedSeats={reserveScheduleDetails.bookedSeats || []}
              selectedSeat={reserveSeatNumber}
              onSelectSeat={setReserveSeatNumber}
              title="Select Seat to Reserve"
            />

            <input
              type="text"
              placeholder="Reserved For"
              value={reserveName}
              onChange={(e) => setReserveName(e.target.value)}
              style={{ width: "100%", padding: "10px", marginTop: "10px" }}
            />

            <input
              type="text"
              placeholder="Phone"
              value={reservePhone}
              onChange={(e) => setReservePhone(e.target.value)}
              style={{ width: "100%", padding: "10px", marginTop: "10px" }}
            />

            <button
              onClick={handleReserveSeat}
              style={{
                marginTop: "10px",
                padding: "10px 16px",
                border: "none",
                borderRadius: "8px",
                background: "#f59e0b",
                color: "white",
              }}
            >
              Reserve Seat
            </button>
          </>
        )}
      </div>

      {/* BOOKINGS */}

      <div style={{ marginTop: "40px" }}>
        <h2>All Bookings</h2>

        <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Name</th>
              <th>Seat</th>
              <th>Route</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.bookingId}</td>
                <td>{booking.passengerName}</td>
                <td>{booking.seatNumber}</td>
                <td>{booking.routeNumber}</td>
                <td>{booking.travelDate}</td>
                <td>{booking.travelTime}</td>
                <td>{booking.status}</td>

                <td>
                  {booking.status !== "CANCELLED" && (
                    <button
                      onClick={() => handleCancelBooking(booking._id)}
                      style={{
                        padding: "6px 12px",
                        border: "none",
                        borderRadius: "6px",
                        background: "#dc2626",
                        color: "white",
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default AdminPage;