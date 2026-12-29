const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    rideId: { type: mongoose.Schema.Types.ObjectId, ref: "Ride", required: true },
    driverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    passengerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, trim: true, default: "" }
  },
  { timestamps: true }
);

ratingSchema.index({ rideId: 1, passengerId: 1 }, { unique: true });

module.exports = mongoose.model("Rating", ratingSchema);
