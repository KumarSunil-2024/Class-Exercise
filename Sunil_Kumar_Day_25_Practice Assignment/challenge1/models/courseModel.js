const connection = require("../config/db");

const addCourse = (course, callback) => {
  const sql = "INSERT INTO courses (title, category, price) VALUES (?, ?, ?)";

  connection.query(
    sql,
    [course.title, course.category, course.price],
    callback,
  );
};

module.exports = { addCourse };
