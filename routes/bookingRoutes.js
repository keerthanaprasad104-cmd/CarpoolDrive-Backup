const express = require("express");
const { bookRide, cancelBooking, getMyBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/bookRide", protect, bookRide);
router.post("/cancelBooking", protect, cancelBooking);
router.get("/my-bookings", protect, getMyBookings);

module.exports = router;
