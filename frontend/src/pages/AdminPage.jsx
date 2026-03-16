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

  const [editingBooking, setEditingBooking] = useState(null);
  const [editScheduleDetails, setEditScheduleDetails] = useState(null);
  const [newSeatNumber, setNewSeatNumber] = useState("");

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

  const handleReserveSeat = async () => {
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

  const openSeatChangeModal = async (booking) => {
    try {
      const res = await API.get(`/schedules/${booking.busScheduleId}`);
      setEditingBooking(booking);
      setEditScheduleDetails(res.data);
      setNewSeatNumber(booking.seatNumber);
    } catch (error) {
      alert("Failed to load seat layout");
    }
  };

  const closeSeatChangeModal = () => {
    setEditingBooking(null);
    setEditScheduleDetails(null);
    setNewSeatNumber("");
  };

  const handleUpdateSeat = async () => {
    if (!editingBooking || !newSeatNumber) {
      alert("Please select a new seat");
      return;
    }

    try {
      await API.put(`/bookings/${editingBooking._id}/change-seat`, {
        newSeatNumber,
      });

      alert("Seat updated successfully");
      closeSeatChangeModal();
      fetchBookings();
      fetchSchedules();

      if (reserveScheduleId) {
        handleReserveScheduleChange(reserveScheduleId);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update seat");
    }
  };

  const bookedCount = bookings.filter((b) => b.status === "BOOKED").length;
  const reservedCount = bookings.filter((b) => b.status === "RESERVED").length;
  const cancelledCount = bookings.filter((b) => b.status === "CANCELLED").length;

  const getStatusBadge = (status) => {
    if (status === "BOOKED") return <span className="badge badge-booked">BOOKED</span>;
    if (status === "RESERVED") return <span className="badge badge-reserved">RESERVED</span>;
    if (status === "CANCELLED") return <span className="badge badge-cancelled">CANCELLED</span>;
    return <span className="badge badge-active">{status}</span>;
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <div className="topbar">
          <div>
            <div className="brand">Admin Dashboard</div>
            <div className="muted">Manage routes, schedules, seats and bookings.</div>
          </div>

          <button className="btn btn-dark" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-card-label">Routes</div>
            <div className="stat-card-value">{routes.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Schedules</div>
            <div className="stat-card-value">{schedules.length}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Booked</div>
            <div className="stat-card-value">{bookedCount}</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-label">Reserved / Cancelled</div>
            <div className="stat-card-value">
              {reservedCount} / {cancelledCount}
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <h2 className="section-title">Create Route</h2>
            <p className="section-subtitle">
              Create reusable routes first, then assign schedules to them.
            </p>

            <form className="form-grid" onSubmit={handleCreateRoute}>
              <div>
                <label className="label">Route Number</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Example: 138"
                  value={routeNumber}
                  onChange={(e) => setRouteNumber(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Route From</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Example: Colombo"
                  value={routeFrom}
                  onChange={(e) => setRouteFrom(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Route To</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Example: Maharagama"
                  value={routeTo}
                  onChange={(e) => setRouteTo(e.target.value)}
                />
              </div>

              <button className="btn btn-success" type="submit">
                Create Route
              </button>
            </form>
          </div>

          <div className="card">
            <h2 className="section-title">Create Schedule</h2>
            <p className="section-subtitle">
              Choose an existing route and create a dated schedule for booking.
            </p>

            <form className="form-grid" onSubmit={handleCreateSchedule}>
              <div>
                <label className="label">Route</label>
                <select
                  className="select"
                  value={selectedRouteId}
                  onChange={(e) => setSelectedRouteId(e.target.value)}
                >
                  <option value="">Select Route</option>
                  {routes.map((route) => (
                    <option key={route._id} value={route._id}>
                      Route {route.routeNumber} | {route.routeFrom} → {route.routeTo}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Travel Date</label>
                <input
                  className="input"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Travel Time</label>
                <input
                  className="input"
                  type="time"
                  value={travelTime}
                  onChange={(e) => setTravelTime(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Bus Number</label>
                <input
                  className="input"
                  type="text"
                  placeholder="Example: NB-1025"
                  value={busNumber}
                  onChange={(e) => setBusNumber(e.target.value)}
                />
              </div>

              <div>
                <label className="label">Total Seats</label>
                <input
                  className="input"
                  type="number"
                  value={totalSeats}
                  onChange={(e) => setTotalSeats(e.target.value)}
                />
              </div>

              <button className="btn btn-primary" type="submit">
                Create Schedule
              </button>
            </form>
          </div>
        </div>

        <div className="spacer-20"></div>

        <div className="card">
          <h2 className="section-title">Reserve Seat</h2>
          <p className="section-subtitle">
            Choose a schedule, view the seat layout, and mark an available seat as reserved.
          </p>

          <div className="form-grid">
            <div>
              <label className="label">Schedule</label>
              <select
                className="select"
                value={reserveScheduleId}
                onChange={(e) => handleReserveScheduleChange(e.target.value)}
              >
                <option value="">Select Schedule</option>
                {schedules.map((schedule) => (
                  <option key={schedule._id} value={schedule._id}>
                    Route {schedule.routeId?.routeNumber} | {schedule.routeId?.routeFrom} → {schedule.routeId?.routeTo} | {schedule.travelDate} | {schedule.travelTime}
                  </option>
                ))}
              </select>
            </div>

            {reserveScheduleDetails && (
              <>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-item-label">Route</span>
                    <span className="summary-item-value">
                      {reserveScheduleDetails.routeId?.routeNumber} |{" "}
                      {reserveScheduleDetails.routeId?.routeFrom} →{" "}
                      {reserveScheduleDetails.routeId?.routeTo}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-item-label">Schedule</span>
                    <span className="summary-item-value">
                      {reserveScheduleDetails.travelDate} | {reserveScheduleDetails.travelTime}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-item-label">Total Seats</span>
                    <span className="summary-item-value">
                      {reserveScheduleDetails.totalSeats}
                    </span>
                  </div>
                </div>

                <SeatLayout
                  title="Select Seat to Reserve"
                  seatStatuses={reserveScheduleDetails.seatStatuses || []}
                  bookedSeats={reserveScheduleDetails.bookedSeats || []}
                  selectedSeat={reserveSeatNumber}
                  onSelectSeat={setReserveSeatNumber}
                  totalSeats={reserveScheduleDetails.totalSeats || 40}
                />

                <div className="grid-2">
                  <div>
                    <label className="label">Reserved For</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="Optional name"
                      value={reserveName}
                      onChange={(e) => setReserveName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="label">Phone Number</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="Optional phone"
                      value={reservePhone}
                      onChange={(e) => setReservePhone(e.target.value)}
                    />
                  </div>
                </div>

                <button className="btn btn-warning" onClick={handleReserveSeat}>
                  Mark Seat as Reserved
                </button>
              </>
            )}
          </div>
        </div>

        <div className="spacer-20"></div>

        <div className="card table-card">
          <h2 className="section-title">Routes</h2>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th>Route Number</th>
                  <th>From</th>
                  <th>To</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((route) => (
                  <tr key={route._id}>
                    <td>{route.routeNumber}</td>
                    <td>{route.routeFrom}</td>
                    <td>{route.routeTo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="spacer-20"></div>

        <div className="card table-card">
          <h2 className="section-title">Schedules</h2>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Bus</th>
                  <th>Total Seats</th>
                </tr>
              </thead>
              <tbody>
                {schedules.map((schedule) => (
                  <tr key={schedule._id}>
                    <td>
                      {schedule.routeId?.routeNumber} | {schedule.routeId?.routeFrom} →{" "}
                      {schedule.routeId?.routeTo}
                    </td>
                    <td>{schedule.travelDate}</td>
                    <td>{schedule.travelTime}</td>
                    <td>{schedule.busNumber}</td>
                    <td>{schedule.totalSeats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="spacer-20"></div>

        <div className="card table-card">
          <h2 className="section-title">Bookings</h2>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Seat</th>
                  <th>Route</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Bus</th>
                  <th>Status</th>
                  <th>Change Seat</th>
                  <th>Cancel</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.bookingId}</td>
                    <td>{booking.passengerName}</td>
                    <td>{booking.phoneNumber}</td>
                    <td>{booking.seatNumber}</td>
                    <td>
                      {booking.routeNumber} | {booking.routeFrom} → {booking.routeTo}
                    </td>
                    <td>{booking.travelDate}</td>
                    <td>{booking.travelTime}</td>
                    <td>{booking.busNumber}</td>
                    <td>{getStatusBadge(booking.status)}</td>
                    <td>
                      {booking.status !== "CANCELLED" && (
                        <button
                          className="btn btn-primary"
                          onClick={() => openSeatChangeModal(booking)}
                        >
                          Change
                        </button>
                      )}
                    </td>
                    <td>
                      {booking.status !== "CANCELLED" && (
                        <button
                          className="btn btn-danger"
                          onClick={() => handleCancelBooking(booking._id)}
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

        {editingBooking && editScheduleDetails && (
          <div className="modal-overlay">
            <div className="modal-card">
              <h2 style={{ marginTop: 0 }}>Change Booking Seat</h2>

              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-item-label">Booking ID</span>
                  <span className="summary-item-value">{editingBooking.bookingId}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Passenger</span>
                  <span className="summary-item-value">{editingBooking.passengerName}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Current Seat</span>
                  <span className="summary-item-value">{editingBooking.seatNumber}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">New Seat</span>
                  <span className="summary-item-value">{newSeatNumber}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Total Seats</span>
                  <span className="summary-item-value">{editScheduleDetails.totalSeats}</span>
                </div>
              </div>

              <div className="spacer-20"></div>

              <SeatLayout
                title="Select New Seat"
                seatStatuses={editScheduleDetails.seatStatuses || []}
                bookedSeats={editScheduleDetails.bookedSeats || []}
                selectedSeat={newSeatNumber}
                onSelectSeat={setNewSeatNumber}
                allowCurrentSeat={editingBooking.seatNumber}
                totalSeats={editScheduleDetails.totalSeats || 40}
              />

              <div className="actions-inline" style={{ marginTop: "20px" }}>
                <button className="btn btn-success" onClick={handleUpdateSeat}>
                  Update Seat
                </button>

                <button className="btn btn-secondary" onClick={closeSeatChangeModal}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;