// Import User model (used to interact with users collection)
const User = require("../models/User");

// bcrypt is used to hash and compare passwords
const bcrypt = require("bcryptjs");

// jwt is used to create login token
const jwt = require("jsonwebtoken");


// ================= SIGNUP =================
exports.signup = async (req, res) => {
  try {
    // Get data from request body
    const { name, email, password } = req.body;

    // Check if any field is empty
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already exists with same email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Convert plain password into hashed password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save new user in database
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Send success response
    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    // If any error happens
    res.status(500).json({ message: "Server error" });
  }
};


// ================= LOGIN =================
exports.login = async (req, res) => {
  try {
    // Get email and password from request
    const { email, password } = req.body;

    // Find user using email
    const user = await User.findOne({ email });

    // If user not found
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Compare entered password with hashed password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    // If password does not match
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create JWT token (used for protected routes)
    const token = jwt.sign(
      { id: user._id },              // payload (user id)
      process.env.JWT_SECRET,        // secret key
      { expiresIn: "1d" }            // token expiry
    );

    // Send token and user details
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
