import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import SeatLayout from "../components/SeatLayout";

function BookingPage() {
  const [routes, setRoutes] = useState([]);
  const [dates, setDates] = useState([]);
  const [schedules, setSchedules] = useState([]);

  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedScheduleId, setSelectedScheduleId] = useState("");
  const [selectedSchedule, setSelectedSchedule] = useState(null);

  const [selectedSeat, setSelectedSeat] = useState("");
  const [passengerName, setPassengerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      const res = await API.get("/routes");
      setRoutes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleRouteChange = async (routeId) => {
    setSelectedRouteId(routeId);
    setSelectedDate("");
    setSelectedScheduleId("");
    setSelectedSchedule(null);
    setSelectedSeat("");
    setSchedules([]);

    try {
      const res = await API.get(`/schedules/filter?routeId=${routeId}`);
      const uniqueDates = [...new Set(res.data.map((item) => item.travelDate))];
      setDates(uniqueDates);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDateChange = async (date) => {
    setSelectedDate(date);
    setSelectedScheduleId("");
    setSelectedSchedule(null);
    setSelectedSeat("");

    try {
      const res = await API.get(
        `/schedules/filter?routeId=${selectedRouteId}&travelDate=${date}`
      );
      setSchedules(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleScheduleChange = async (scheduleId) => {
    setSelectedScheduleId(scheduleId);
    setSelectedSeat("");

    try {
      const res = await API.get(`/schedules/${scheduleId}`);
      setSelectedSchedule(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleBooking = async () => {
    if (!selectedSchedule || !selectedSeat || !passengerName || !phoneNumber) {
      alert("Please complete all booking details");
      return;
    }

    try {
      const payload = {
        passengerName,
        phoneNumber,
        seatNumber: selectedSeat,
        routeId: selectedSchedule.routeId._id,
        routeNumber: selectedSchedule.routeId.routeNumber,
        routeFrom: selectedSchedule.routeId.routeFrom,
        routeTo: selectedSchedule.routeId.routeTo,
        travelDate: selectedSchedule.travelDate,
        travelTime: selectedSchedule.travelTime,
        busNumber: selectedSchedule.busNumber,
        busScheduleId: selectedSchedule._id,
      };

      const res = await API.post("/bookings", payload);
      navigate(`/confirmation/${res.data.booking.bookingId}`);
    } catch (error) {
      alert(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="app-shell">
      <div className="page-container">
        <div className="topbar">
          <div className="brand">Book Your Seat</div>

          <div className="nav-links">
            <Link className="nav-link" to="/">
              Home
            </Link>
            <Link className="nav-link" to="/admin-login">
              Admin Login
            </Link>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <h2 className="section-title">Travel details</h2>
            <p className="section-subtitle">
              Select route, date, and time to load available seats.
            </p>

            <div className="form-grid">
              <div>
                <label className="label">Route</label>
                <select
                  className="select"
                  value={selectedRouteId}
                  onChange={(e) => handleRouteChange(e.target.value)}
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
                <label className="label">Date</label>
                <select
                  className="select"
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  disabled={!selectedRouteId}
                >
                  <option value="">Select Date</option>
                  {dates.map((date, index) => (
                    <option key={index} value={date}>
                      {date}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Time / Schedule</label>
                <select
                  className="select"
                  value={selectedScheduleId}
                  onChange={(e) => handleScheduleChange(e.target.value)}
                  disabled={!selectedDate}
                >
                  <option value="">Select Time</option>
                  {schedules.map((schedule) => (
                    <option key={schedule._id} value={schedule._id}>
                      {schedule.travelTime} | Bus {schedule.busNumber}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Trip summary</h2>
            <p className="section-subtitle">
              Your selected route and travel information will appear here.
            </p>

            {selectedSchedule ? (
              <div className="summary-grid">
                <div className="summary-item">
                  <span className="summary-item-label">Route Number</span>
                  <span className="summary-item-value">
                    {selectedSchedule.routeId.routeNumber}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Bus Number</span>
                  <span className="summary-item-value">{selectedSchedule.busNumber}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Route</span>
                  <span className="summary-item-value">
                    {selectedSchedule.routeId.routeFrom} → {selectedSchedule.routeId.routeTo}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Travel Date</span>
                  <span className="summary-item-value">{selectedSchedule.travelDate}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Travel Time</span>
                  <span className="summary-item-value">{selectedSchedule.travelTime}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Selected Seat</span>
                  <span className="summary-item-value">
                    {selectedSeat || "Not selected yet"}
                  </span>
                </div>
                <div className="summary-item">
                  <span className="summary-item-label">Total Seats</span>
                  <span className="summary-item-value">
                    {selectedSchedule.totalSeats}
                  </span>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                Select a route, date and time to see the trip summary.
              </div>
            )}
          </div>
        </div>

        {selectedSchedule && (
          <>
            <div className="spacer-20"></div>

            <div className="grid-2">
              <div className="card">
                <SeatLayout
                  title="Choose your seat"
                  seatStatuses={selectedSchedule.seatStatuses || []}
                  bookedSeats={selectedSchedule.bookedSeats || []}
                  selectedSeat={selectedSeat}
                  onSelectSeat={setSelectedSeat}
                  totalSeats={selectedSchedule.totalSeats || 40}
                />
              </div>

              <div className="card">
                <h2 className="section-title">Passenger details</h2>
                <p className="section-subtitle">
                  Enter the passenger information to complete the booking.
                </p>

                <div className="form-grid">
                  <div>
                    <label className="label">Passenger Name</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="Enter passenger name"
                      value={passengerName}
                      onChange={(e) => setPassengerName(e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="label">Phone Number</label>
                    <input
                      className="input"
                      type="text"
                      placeholder="Enter phone number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>

                  <button className="btn btn-primary" onClick={handleBooking}>
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default BookingPage;