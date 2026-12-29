const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    department: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    profileImage: { type: String, default: "/images/default-avatar.svg" },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    ecoScore: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
