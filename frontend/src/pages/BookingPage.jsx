import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
      const res = await API.get(`/schedules/filter?routeId=${selectedRouteId}&travelDate=${date}`);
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
    <div style={{ padding: "20px" }}>
      <h1>Book Your Seat</h1>

      <div style={{ marginBottom: "15px" }}>
        <label><strong>Select Route</strong></label>
        <br />
        <select
          value={selectedRouteId}
          onChange={(e) => handleRouteChange(e.target.value)}
          style={{ padding: "10px", minWidth: "420px", marginTop: "8px" }}
        >
          <option value="">Select Route</option>
          {routes.map((route) => (
            <option key={route._id} value={route._id}>
              Route {route.routeNumber} | {route.routeFrom} → {route.routeTo}
            </option>
          ))}
        </select>
      </div>

      {selectedRouteId && (
        <div style={{ marginBottom: "15px" }}>
          <label><strong>Select Date</strong></label>
          <br />
          <select
            value={selectedDate}
            onChange={(e) => handleDateChange(e.target.value)}
            style={{ padding: "10px", minWidth: "420px", marginTop: "8px" }}
          >
            <option value="">Select Date</option>
            {dates.map((date, index) => (
              <option key={index} value={date}>
                {date}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedDate && (
        <div style={{ marginBottom: "15px" }}>
          <label><strong>Select Time / Schedule</strong></label>
          <br />
          <select
            value={selectedScheduleId}
            onChange={(e) => handleScheduleChange(e.target.value)}
            style={{ padding: "10px", minWidth: "420px", marginTop: "8px" }}
          >
            <option value="">Select Time</option>
            {schedules.map((schedule) => (
              <option key={schedule._id} value={schedule._id}>
                {schedule.travelTime} | Bus {schedule.busNumber}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedSchedule && (
        <>
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              border: "1px solid #ccc",
              borderRadius: "10px",
              background: "#f8fafc",
              maxWidth: "500px",
            }}
          >
            <p><strong>Route Number:</strong> {selectedSchedule.routeId.routeNumber}</p>
            <p><strong>Route:</strong> {selectedSchedule.routeId.routeFrom} → {selectedSchedule.routeId.routeTo}</p>
            <p><strong>Date:</strong> {selectedSchedule.travelDate}</p>
            <p><strong>Time:</strong> {selectedSchedule.travelTime}</p>
            <p><strong>Bus Number:</strong> {selectedSchedule.busNumber}</p>
          </div>

          <h3 style={{ marginTop: "20px" }}>Select Seat</h3>

          <SeatLayout
            bookedSeats={selectedSchedule.bookedSeats}
            selectedSeat={selectedSeat}
            onSelectSeat={setSelectedSeat}
          />

          <div style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Passenger Name"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              style={{ padding: "10px", width: "250px", marginBottom: "10px" }}
            />
            <br />

            <input
              type="text"
              placeholder="Phone Number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              style={{ padding: "10px", width: "250px", marginBottom: "10px" }}
            />
            <br />

            <button
              onClick={handleBooking}
              style={{
                padding: "12px 20px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#2563eb",
                color: "white",
                cursor: "pointer",
              }}
            >
              Confirm Booking
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default BookingPage;