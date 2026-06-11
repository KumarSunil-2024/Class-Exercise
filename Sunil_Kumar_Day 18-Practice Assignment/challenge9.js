const fs = require("fs").promises;

async function copyFile() {
  try {
    // Read content from input.txt
    const data = await fs.readFile("input.txt", "utf8");

    // Bonus: Artificial delay of 1 second
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Write content to output.txt
    await fs.writeFile("output.txt", data);

    console.log("File copied successfully!");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

copyFile();
