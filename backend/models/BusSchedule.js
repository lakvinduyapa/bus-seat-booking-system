const mongoose = require("mongoose");

const busScheduleSchema = new mongoose.Schema(
  {
    routeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Route",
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
      trim: true,
    },
    totalSeats: {
      type: Number,
      default: 40,
    },
    bookedSeats: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("BusSchedule", busScheduleSchema);