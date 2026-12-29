const mongoose = require("mongoose");

const campusPickupPoints = ["Main Gate", "Hostel", "Library", "Parking Area"];

const rideSchema = new mongoose.Schema(
  {
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    pickup: { type: String, enum: campusPickupPoints, required: true },
    destination: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    seats: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    vehicleNumber: { type: String, required: true, trim: true },
    vehicleType: { type: String, required: true, trim: true },
    rideType: { type: String, enum: ["Normal Ride", "Women-Only Ride"], default: "Normal Ride" },
    department: { type: String, required: true, trim: true },
    isEventRide: { type: Boolean, default: false },
    eventName: { type: String, trim: true, default: "" }
  },
  { timestamps: true }
);

module.exports = {
  Ride: mongoose.model("Ride", rideSchema),
  campusPickupPoints
};
