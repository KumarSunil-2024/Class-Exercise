const chalk = require("chalk");
const figlet = require("figlet");

figlet("Welcome to Node.js", (error, output) => {
    if (error) {
        console.log("Unable to generate text.");
        return;
    }

    console.log(chalk.green(output));
});