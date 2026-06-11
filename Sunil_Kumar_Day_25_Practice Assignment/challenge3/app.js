const sequelize = require("./config/database");

const Instructor = require("./models/Instructor");
const Course = require("./models/Course");

// One Instructor -> Many Courses
Instructor.hasMany(Course, {
  foreignKey: "instructorId",
});

Course.belongsTo(Instructor, {
  foreignKey: "instructorId",
});

const runApp = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database Connected");

    await sequelize.sync({ force: true });

    const instructor = await Instructor.create({
      name: "Ankit Sharma",
      expertise: "Web Development",
    });

    await Course.bulkCreate([
      {
        title: "Node.js Bootcamp",
        duration: "8 Weeks",
        instructorId: instructor.id,
      },
      {
        title: "Express.js Mastery",
        duration: "6 Weeks",
        instructorId: instructor.id,
      },
    ]);

    const result = await Instructor.findOne({
      where: {
        name: "Ankit Sharma",
      },
      include: Course,
    });

    console.log("\nInstructor:", result.name);

    result.Courses.forEach((course) => {
      console.log(`${course.title} - ${course.duration}`);
    });

    await sequelize.close();
  } catch (error) {
    console.error("ERROR:", error);
  }
};

runApp();
