const fs = require("fs"); // Import fs module

fs.readFile("data.txt", "utf8", (err, data) => {
  // Read file asynchronously
  if (err) {
    console.error(err);
    return;
  }

  console.log("File Content:"); // Show file content
  console.log(data); // Print file data

  setTimeout(() => {
    console.log("Read operation completed");
  }, 2000); // Delay two seconds
});

console.log("Reading file asynchronously..."); // Executes immediately
