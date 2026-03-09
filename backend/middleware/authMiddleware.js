const jwt = require("jsonwebtoken");
const { tokenExists } = require("../utils/token");

const SECRET_KEY = "SUPER_SECRET_KEY";

const authMiddleware = (req, res, next) => {

  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization token missing",
    });
  }

  const token = authHeader.split(" ")[1];

  if (tokenExists(token)) {
    return res.status(403).json({
      message: "Token has been revoked",
    });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }

    req.user = decoded;
    next();
  });
};

module.exports = authMiddleware;