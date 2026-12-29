const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    rideId: { type: mongoose.Schema.Types.ObjectId, ref: "Ride", required: true },
    passengerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["booked", "cancelled"], default: "booked" }
  },
  { timestamps: true }
);

bookingSchema.index({ rideId: 1, passengerId: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);
