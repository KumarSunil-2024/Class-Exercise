const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Instructor = sequelize.define("Instructor", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  expertise: {
    type: DataTypes.STRING,
  },
});

module.exports = Instructor;
