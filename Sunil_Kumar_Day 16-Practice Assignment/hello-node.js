console.log("Node.js Version:", process.version);
console.log("File Name:", __filename);
console.log("Folder Path:", __dirname);

let seconds = 0;

const timer = setInterval(() => {
    seconds += 3;
    console.log(`Welcome! Node.js has been running for ${seconds} seconds.`);
}, 3000);

setTimeout(() => {
    clearInterval(timer);
    console.log("Stopped the timer after 10 seconds.");
}, 10000);