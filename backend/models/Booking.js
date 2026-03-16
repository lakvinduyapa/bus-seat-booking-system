const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
    },
    passengerName: {
      type: String,
      required: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    seatNumber: {
      type: String,
      required: true,
    },
    routeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Route",
      required: true,
    },
    routeNumber: {
      type: String,
      required: true,
    },
    routeFrom: {
      type: String,
      required: true,
    },
    routeTo: {
      type: String,
      required: true,
    },
    travelDate: {
      type: String,
      required: true,
    },
    travelTime: {
      type: String,
      required: true,
    },
    busNumber: {
      type: String,
      required: true,
    },
    busScheduleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BusSchedule",
      required: true,
    },
    status: {
      type: String,
      enum: ["BOOKED", "CANCELLED", "RESERVED"],
      default: "BOOKED",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);