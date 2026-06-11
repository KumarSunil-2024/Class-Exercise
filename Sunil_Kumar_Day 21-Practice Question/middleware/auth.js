function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.status(401).send("Please Login First");
}

function isAdmin(req, res, next) {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  res.status(403).send("Access Denied");
}

module.exports = {
  isAuthenticated,
  isAdmin
};