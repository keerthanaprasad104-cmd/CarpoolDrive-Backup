const { Ride, campusPickupPoints } = require("../models/Ride");
const Booking = require("../models/Booking");

exports.home = (req, res) => {
  res.render("home", { title: "Campus Carpool", campusPickupPoints });
};

exports.registerPage = (req, res) => {
  res.render("register", { title: "Register", error: null });
};

exports.loginPage = (req, res) => {
  res.render("login", { title: "Login", error: null });
};

exports.dashboard = async (req, res) => {
  const [recentRides, bookingCount, offeredRideCount] = await Promise.all([
    Ride.find().populate("driverId", "name department").sort({ createdAt: -1 }).limit(6),
    Booking.countDocuments({ passengerId: req.user._id, status: "booked" }),
    Ride.countDocuments({ driverId: req.user._id })
  ]);

  res.render("dashboard", {
    title: "Dashboard",
    recentRides,
    bookingCount,
    offeredRideCount,
    ecoScore: req.user.ecoScore || 0
  });
};

exports.offerRidePage = (req, res) => {
  res.render("offer-ride", { title: "Offer Ride", error: null, campusPickupPoints });
};
