const fs = require("fs").promises;

const userInput = "Node.js is awesome!";

async function fileHandler() {
  try {
    await fs.writeFile("feedback.txt", userInput);

    console.log("Data written successfully.");

    console.log("Reading file...");

    const data = await fs.readFile("feedback.txt");

    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

fileHandler();
