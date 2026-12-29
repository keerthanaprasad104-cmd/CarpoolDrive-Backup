const User = require("../models/User");
const Rating = require("../models/Rating");

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  const ratings = await Rating.find({ driverId: req.user._id });
  const averageRating = ratings.length
    ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
    : "N/A";

  return res.render("profile", { title: "My Profile", profile: user, averageRating, error: null, success: null });
};

exports.updateProfile = async (req, res) => {
  try {
    const updates = {
      name: req.body.name,
      department: req.body.department,
      year: req.body.year,
      phone: req.body.phone
    };
    if (req.file) {
      updates.profileImage = `/uploads/profiles/${req.file.filename}`;
    }
    await User.findByIdAndUpdate(req.user._id, updates, { runValidators: true });
    const profile = await User.findById(req.user._id).select("-password");
    const ratings = await Rating.find({ driverId: req.user._id });
    const averageRating = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)
      : "N/A";
    return res.render("profile", {
      title: "My Profile",
      profile,
      averageRating,
      error: null,
      success: "Profile updated successfully"
    });
  } catch (error) {
    const profile = await User.findById(req.user._id).select("-password");
    return res.status(400).render("profile", {
      title: "My Profile",
      profile,
      averageRating: "N/A",
      error: "Could not update profile",
      success: null
    });
  }
};
