const express = require("express");
const router = express.Router();
const BusSchedule = require("../models/BusSchedule");
const Booking = require("../models/Booking");
const { protectAdmin } = require("../middleware/authMiddleware");

router.post("/", protectAdmin, async (req, res) => {
  try {
    const { routeId, travelDate, travelTime, busNumber, totalSeats } = req.body;

    const existingSchedule = await BusSchedule.findOne({
      routeId,
      travelDate,
      travelTime,
      busNumber,
    });

    if (existingSchedule) {
      return res.status(400).json({ message: "Schedule already exists" });
    }

    const schedule = await BusSchedule.create({
      routeId,
      travelDate,
      travelTime,
      busNumber,
      totalSeats,
    });

    const populatedSchedule = await BusSchedule.findById(schedule._id).populate("routeId");

    res.status(201).json(populatedSchedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const schedules = await BusSchedule.find()
      .populate("routeId")
      .sort({ createdAt: -1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/filter", async (req, res) => {
  try {
    const { routeId, travelDate } = req.query;

    const query = {};
    if (routeId) query.routeId = routeId;
    if (travelDate) query.travelDate = travelDate;

    const schedules = await BusSchedule.find(query)
      .populate("routeId")
      .sort({ travelTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const schedule = await BusSchedule.findById(req.params.id).populate("routeId");

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    const activeBookings = await Booking.find({
      busScheduleId: schedule._id,
      status: { $in: ["BOOKED", "RESERVED"] },
    }).select("seatNumber status");

    const seatStatuses = activeBookings.map((booking) => ({
      seatNumber: booking.seatNumber,
      status: booking.status,
    }));

    res.json({
      ...schedule.toObject(),
      seatStatuses,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;