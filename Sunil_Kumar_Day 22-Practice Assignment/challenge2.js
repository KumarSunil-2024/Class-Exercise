const { body, validationResult } = require("express-validator");

const validateCourse = [
  body("name").notEmpty().withMessage("Course name is required"),

  body("duration").notEmpty().withMessage("Course duration is required"),
];

module.exports = {
  validateCourse,
  validationResult,
};
