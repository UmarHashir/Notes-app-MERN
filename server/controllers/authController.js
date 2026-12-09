const crypto = require("crypto");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {
  DEMO_EMAIL,
  DEMO_NAME,
  seedDemoNotes,
} = require("../utils/demoSeed");

const generateToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const sendAuthResponse = (res, statusCode, message, user) => {
  res.status(statusCode).json({
    message,
    token: generateToken(user._id),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    sendAuthResponse(res, 200, "Login successful", user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// One-click demo access for portfolio visitors. Creates the demo user
// on first use (with an unguessable random password — demo access is
// only via this endpoint, never via the password login form) and
// seeds sample notes scoped to the demo user.
const demoLogin = async (req, res) => {
  try {
    let user = await User.findOne({ email: DEMO_EMAIL });

    if (!user) {
      const randomPassword = crypto.randomBytes(32).toString("hex");
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      user = await User.create({
        name: DEMO_NAME,
        email: DEMO_EMAIL,
        password: hashedPassword,
        isDemo: true,
      });
    }

    await seedDemoNotes(user._id);

    sendAuthResponse(res, 200, "Demo login successful", user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  demoLogin,
};
