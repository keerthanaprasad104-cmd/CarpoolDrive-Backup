const express = require("express");
const {
  createRide,
  getRides,
  getRideDetails,
  getMyRides,
  updateRide,
  deleteRide
} = require("../controllers/rideController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/createRide", protect, createRide);
router.get("/rides", protect, getRides);
router.get("/rides/:id", protect, getRideDetails);
router.get("/my-rides", protect, getMyRides);
router.put("/updateRide", protect, updateRide);
router.post("/updateRide", protect, updateRide);
router.delete("/deleteRide", protect, deleteRide);
router.post("/deleteRide", protect, deleteRide);

module.exports = router;
