const express = require("express");
const {
  home,
  registerPage,
  loginPage,
  dashboard,
  offerRidePage
} = require("../controllers/pageController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", home);
router.get("/register", registerPage);
router.get("/login", loginPage);
router.get("/dashboard", protect, dashboard);
router.get("/offer-ride", protect, offerRidePage);

module.exports = router;
