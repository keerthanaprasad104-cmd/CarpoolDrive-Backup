const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { createToken } = require("../middleware/authMiddleware");

function validateRegistration(body) {
  const { name, email, password, department, year, phone } = body;
  if (!name || !email || !password || !department || !year || !phone) {
    return "All fields are required";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }
  return null;
}

exports.register = async (req, res) => {
  try {
    const error = validateRegistration(req.body);
    if (error) return res.status(400).render("register", { title: "Register", error });

    const { name, email, password, department, year, phone } = req.body;
    const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).render("register", { title: "Register", error: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      department,
      year,
      phone
    });

    const token = createToken(user);
    res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    return res.redirect("/dashboard");
  } catch (err) {
    return res.status(500).render("register", { title: "Register", error: "Server error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).render("login", { title: "Login", error: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).render("login", { title: "Login", error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).render("login", { title: "Login", error: "Invalid credentials" });
    }

    const token = createToken(user);
    res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
    return res.redirect("/dashboard");
  } catch (err) {
    return res.status(500).render("login", { title: "Login", error: "Server error" });
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  return res.redirect("/login");
};
