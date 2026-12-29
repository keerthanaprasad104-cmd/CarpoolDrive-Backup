const Rating = require("../models/Rating");
const Booking = require("../models/Booking");
const { Ride } = require("../models/Ride");

exports.createRating = async (req, res) => {
  const { rideId, rating, comment } = req.body;
  const booking = await Booking.findOne({ rideId, passengerId: req.user._id, status: "booked" });
  if (!booking) return res.status(403).send("Only booked passengers can rate");

  const ride = await Ride.findById(rideId);
  if (!ride) return res.status(404).send("Ride not found");

  await Rating.findOneAndUpdate(
    { rideId, passengerId: req.user._id },
    {
      rideId,
      driverId: ride.driverId,
      passengerId: req.user._id,
      rating: Number(rating),
      comment
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return res.redirect(`/rides/${rideId}`);
};
