const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Create a new user account.
const userRegister = async (req, res) => {
  try {
    // The validation middleware checks these fields before this function runs.
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Do not create a second account with the same email address.
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email Already exists",
      });
    }

    // Never save the plain-text password in the database.
    // The second argument is the bcrypt salt-round count.
    const hashPassword = await bcrypt.hash(password, 10);

    // New accounts are regular users by default.
    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role: "user",
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server error",
    });
  }
};
// Check the user's credentials and return a JWT access token.

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // This is a second safety check in addition to route validation.
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // The User model hides password by default with select:false.
    // Add it back here only because login needs it for comparison.
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare the submitted password with the stored hash.
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    //check password
    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or Password",
      });
    }

    // Put only the user's ID and role inside the signed token.
    // The client sends this token on later protected requests.
    const accessToken = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "15m" },
    );

    // Send the token to the client for protected requests.
    return res.status(200).json({
      success: true,
      message: "Login Successful",
      accessToken,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { userRegister, userLogin };
