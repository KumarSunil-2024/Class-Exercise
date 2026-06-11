const fs = require("fs").promises; // Promise-based fs module

fs.readFile("input.txt", "utf8") // Read file promise
  .then((data) => {
    return fs.writeFile("output.txt", data); // Write file promise
  })
  .then(() => {
    console.log("File copied successfully!");
  })
  .catch((err) => {
    // Handle any errors
    console.error("Error:", err);
  });
