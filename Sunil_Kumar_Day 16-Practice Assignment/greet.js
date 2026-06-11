const moment = require("moment");

const userName = process.argv[2];

const currentDateTime = moment().format("ddd MMM D YYYY, hh:mm A");

console.log(`Hello, ${userName}! Today is ${currentDateTime}`);