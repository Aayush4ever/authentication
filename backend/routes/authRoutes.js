const express = require("express");
const jwt = require("jsonwebtoken");

const authMiddleware = require("../middleware/authMiddleware");
const { storeToken } = require("../utils/token");

const router = express.Router();

const SECRET_KEY = "SUPER_SECRET_KEY";

const VALID_USER = {
  username: "admin",
  password: "admin123",
};

let lastLogin = null;

const generateToken = (payload) => {
  return jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(401).json({
      message: "Credentials required",
    });
  }

  const isValid =
    username === VALID_USER.username &&
    password === VALID_USER.password;

  if (!isValid) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  lastLogin = new Date();

  const token = generateToken({ username });

  res.status(200).json({
    token,
  });
});

router.get("/profile", authMiddleware, (req, res) => {

  const profileData = {
    username: req.user.username,
    message: "Welcome to your dashboard",
    loginTimestamp: lastLogin,
  };

  res.status(200).json(profileData);
});


router.post("/logout", authMiddleware, (req, res) => {

  const authHeader = req.headers.authorization;
  const token = authHeader.split(" ")[1];

  storeToken(token);

  res.status(200).json({
    message: "Session terminated successfully",
  });
});

module.exports = router;