const { Ride, campusPickupPoints } = require("../models/Ride");
const Booking = require("../models/Booking");

exports.createRide = async (req, res) => {
  try {
    const data = {
      driverId: req.user._id,
      pickup: req.body.pickup,
      destination: req.body.destination,
      date: req.body.date,
      time: req.body.time,
      seats: Number(req.body.seats),
      price: Number(req.body.price),
      vehicleNumber: req.body.vehicleNumber,
      vehicleType: req.body.vehicleType,
      rideType: req.body.rideType,
      department: req.body.department,
      isEventRide: req.body.isEventRide === "on",
      eventName: req.body.eventName || ""
    };
    await Ride.create(data);
    return res.redirect("/my-rides");
  } catch (error) {
    return res.status(400).render("offer-ride", {
      title: "Offer Ride",
      error: "Failed to create ride",
      campusPickupPoints
    });
  }
};

exports.getRides = async (req, res) => {
  const { pickup, destination, date, department } = req.query;
  const filter = {};
  if (pickup) filter.pickup = pickup;
  if (destination) filter.destination = new RegExp(destination, "i");
  if (date) filter.date = date;
  if (department) filter.department = department;

  const rides = await Ride.find(filter).populate("driverId", "name department").sort({ createdAt: -1 });
  return res.render("search-ride", { title: "Search Ride", rides, campusPickupPoints, query: req.query });
};

exports.getRideDetails = async (req, res) => {
  const ride = await Ride.findById(req.params.id).populate("driverId", "name department profileImage");
  if (!ride) return res.status(404).render("404", { title: "Not Found", user: req.user });
  const booking = await Booking.findOne({ rideId: ride._id, passengerId: req.user._id });
  return res.render("ride-details", { title: "Ride Details", ride, booking });
};

exports.getMyRides = async (req, res) => {
  const rides = await Ride.find({ driverId: req.user._id }).sort({ createdAt: -1 });
  return res.render("my-rides", { title: "My Offered Rides", rides });
};

exports.updateRide = async (req, res) => {
  const ride = await Ride.findOne({ _id: req.body.rideId, driverId: req.user._id });
  if (!ride) return res.status(404).send("Ride not found");

  Object.assign(ride, {
    pickup: req.body.pickup,
    destination: req.body.destination,
    date: req.body.date,
    time: req.body.time,
    seats: Number(req.body.seats),
    price: Number(req.body.price),
    vehicleNumber: req.body.vehicleNumber,
    vehicleType: req.body.vehicleType,
    rideType: req.body.rideType,
    department: req.body.department,
    isEventRide: req.body.isEventRide === "on",
    eventName: req.body.eventName || ""
  });

  await ride.save();
  return res.redirect("/my-rides");
};

exports.deleteRide = async (req, res) => {
  await Ride.findOneAndDelete({ _id: req.body.rideId, driverId: req.user._id });
  await Booking.deleteMany({ rideId: req.body.rideId });
  return res.redirect("/my-rides");
};
