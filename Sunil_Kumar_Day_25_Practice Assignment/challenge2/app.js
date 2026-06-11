const connectDB = require("./config/db");
const User = require("./models/User");
const Enrollment = require("./models/Enrollment");

const runApp = async () => {
  await connectDB();

  // Clear old data
  await User.deleteMany();
  await Enrollment.deleteMany();

  // Create User
  const user = await User.create({
    name: "Rahul Kumar",
    email: "rahul@example.com",
  });

  // Create Enrollment
  await Enrollment.create({
    userId: user._id,
    courseName: "React Advanced",
  });

  // Fetch Enrollment Details
  const enrollments = await Enrollment.find().populate("userId");

  console.log("\nEnrollment Details:\n");

  enrollments.forEach((enrollment) => {
    console.log({
      student: enrollment.userId.name,
      email: enrollment.userId.email,
      course: enrollment.courseName,
    });
  });

  process.exit();
};

runApp();
