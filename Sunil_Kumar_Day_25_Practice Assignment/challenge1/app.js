const connection = require("./config/db");
const { addCourse } = require("./models/courseModel");

connection.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }

  console.log("Connected to MySQL");

  const course = {
    title: "Node.js Masterclass",
    category: "Backend Development",
    price: 4999,
  };

  addCourse(course, (err, result) => {
    if (err) {
      console.error(err);
      return;
    }

    console.log(`Course inserted successfully. ID: ${result.insertId}`);

    connection.end();
  });
});
