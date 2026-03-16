const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const BusSchedule = require("../models/BusSchedule");
const { protectAdmin } = require("../middleware/authMiddleware");

function generateBookingId() {
  return "BK" + Date.now();
}

// User creates a normal booking
router.post("/", async (req, res) => {
  try {
    const {
      passengerName,
      phoneNumber,
      seatNumber,
      routeId,
      routeNumber,
      routeFrom,
      routeTo,
      travelDate,
      travelTime,
      busNumber,
      busScheduleId,
    } = req.body;

    const schedule = await BusSchedule.findById(busScheduleId).populate("routeId");

    if (!schedule) {
      return res.status(404).json({ message: "Bus schedule not found" });
    }

    if (schedule.bookedSeats.includes(seatNumber)) {
      return res.status(400).json({ message: "Seat already booked or reserved" });
    }

    schedule.bookedSeats.push(seatNumber);
    await schedule.save();

    const booking = await Booking.create({
      bookingId: generateBookingId(),
      passengerName,
      phoneNumber,
      seatNumber,
      routeId,
      routeNumber,
      routeFrom,
      routeTo,
      travelDate,
      travelTime,
      busNumber,
      busScheduleId,
      status: "BOOKED",
    });

    res.status(201).json({
      message: "Booking successful",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Admin reserves a seat
router.post("/reserve", protectAdmin, async (req, res) => {
  try {
    const {
      passengerName,
      phoneNumber,
      seatNumber,
      routeId,
      routeNumber,
      routeFrom,
      routeTo,
      travelDate,
      travelTime,
      busNumber,
      busScheduleId,
    } = req.body;

    const schedule = await BusSchedule.findById(busScheduleId).populate("routeId");

    if (!schedule) {
      return res.status(404).json({ message: "Bus schedule not found" });
    }

    if (schedule.bookedSeats.includes(seatNumber)) {
      return res.status(400).json({ message: "Seat already booked or reserved" });
    }

    schedule.bookedSeats.push(seatNumber);
    await schedule.save();

    const booking = await Booking.create({
      bookingId: generateBookingId(),
      passengerName: passengerName || "Admin Reserved",
      phoneNumber: phoneNumber || "-",
      seatNumber,
      routeId,
      routeNumber,
      routeFrom,
      routeTo,
      travelDate,
      travelTime,
      busNumber,
      busScheduleId,
      status: "RESERVED",
    });

    res.status(201).json({
      message: "Seat reserved successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Admin cancels a booking or reserved seat
router.put("/:id/cancel", protectAdmin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "CANCELLED") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const schedule = await BusSchedule.findById(booking.busScheduleId);

    if (schedule) {
      schedule.bookedSeats = schedule.bookedSeats.filter(
        (seat) => seat !== booking.seatNumber
      );
      await schedule.save();
    }

    booking.status = "CANCELLED";
    await booking.save();

    res.json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get booking by bookingId
router.get("/:bookingId", async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.bookingId });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;