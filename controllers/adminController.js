const User = require("../models/User");
const { Ride } = require("../models/Ride");
const Booking = require("../models/Booking");
const Rating = require("../models/Rating");

exports.getDashboard = async (req, res) => {
  const [users, rides, bookings, ratings] = await Promise.all([
    User.find().select("-password").sort({ createdAt: -1 }),
    Ride.find().populate("driverId", "name").sort({ createdAt: -1 }),
    Booking.find().populate("rideId passengerId").sort({ createdAt: -1 }),
    Rating.find().populate("driverId passengerId rideId").sort({ createdAt: -1 })
  ]);

  return res.render("admin-dashboard", {
    title: "Admin Dashboard",
    users,
    rides,
    bookings,
    ratings,
    stats: {
      totalUsers: users.length,
      totalRides: rides.length,
      totalBookings: bookings.length
    }
  });
};

exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  return res.json(users);
};

exports.getRides = async (req, res) => {
  const rides = await Ride.find().populate("driverId", "name email");
  return res.json(rides);
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.body.userId);
  return res.redirect("/admin/dashboard");
};

exports.deleteRide = async (req, res) => {
  await Ride.findByIdAndDelete(req.body.rideId);
  await Booking.deleteMany({ rideId: req.body.rideId });
  await Rating.deleteMany({ rideId: req.body.rideId });
  return res.redirect("/admin/dashboard");
};
