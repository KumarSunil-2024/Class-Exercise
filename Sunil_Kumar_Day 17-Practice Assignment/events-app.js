const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("userLoggedIn", (username) => {
  console.log(`User ${username} logged in.`);
});

eventEmitter.on("userLoggedOut", (username) => {
  console.log(`User ${username} logged out.`);
});

eventEmitter.on("sessionExpired", (username) => {
  console.log(`Session expired for ${username}.`);
});

eventEmitter.emit("userLoggedIn", "Sunil");

eventEmitter.emit("userLoggedOut", "Sunil");

setTimeout(() => {
  eventEmitter.emit("sessionExpired", "Sunil");
}, 5000);
