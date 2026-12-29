const express = require("express");
const {
  getDashboard,
  getUsers,
  getRides,
  deleteUser,
  deleteRide
} = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/admin/dashboard", protect, adminOnly, getDashboard);
router.get("/admin/users", protect, adminOnly, getUsers);
router.get("/admin/rides", protect, adminOnly, getRides);
router.post("/admin/delete-user", protect, adminOnly, deleteUser);
router.post("/admin/delete-ride", protect, adminOnly, deleteRide);

module.exports = router;
