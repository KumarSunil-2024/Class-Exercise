const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 5,

  handler: (req, res) => {
    res.status(429).json({
      error: "Too many requests",
    });
  },
});

module.exports = apiLimiter;
