const Booking = require("../models/Booking");
const { Ride } = require("../models/Ride");
const User = require("../models/User");

const CO2_PER_RIDE_KG = 2.31;

exports.bookRide = async (req, res) => {
  const ride = await Ride.findById(req.body.rideId);
  if (!ride) return res.status(404).send("Ride not found");
  if (ride.seats <= 0) return res.status(400).send("No seats available");
  if (String(ride.driverId) === String(req.user._id)) return res.status(400).send("Cannot book your own ride");

  const existing = await Booking.findOne({ rideId: ride._id, passengerId: req.user._id });
  if (existing && existing.status === "booked") return res.status(400).send("Ride already booked");

  if (existing && existing.status === "cancelled") {
    existing.status = "booked";
    await existing.save();
  } else {
    await Booking.create({ rideId: ride._id, passengerId: req.user._id, status: "booked" });
  }

  ride.seats -= 1;
  await ride.save();
  await User.findByIdAndUpdate(req.user._id, { $inc: { ecoScore: CO2_PER_RIDE_KG } });
  return res.redirect("/my-bookings");
};

exports.cancelBooking = async (req, res) => {
  const booking = await Booking.findOne({ rideId: req.body.rideId, passengerId: req.user._id });
  if (!booking || booking.status !== "booked") return res.status(404).send("Booking not found");

  booking.status = "cancelled";
  await booking.save();

  const ride = await Ride.findById(req.body.rideId);
  if (ride) {
    ride.seats += 1;
    await ride.save();
  }
  await User.findByIdAndUpdate(req.user._id, { $inc: { ecoScore: -CO2_PER_RIDE_KG } });
  return res.redirect("/my-bookings");
};

exports.getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ passengerId: req.user._id })
    .populate({
      path: "rideId",
      populate: { path: "driverId", select: "name department" }
    })
    .sort({ createdAt: -1 });

  return res.render("my-bookings", { title: "My Bookings", bookings });
};
