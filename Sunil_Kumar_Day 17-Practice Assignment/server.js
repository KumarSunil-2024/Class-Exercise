const http = require("http");

const server = http.createServer((request, response) => {
  if (request.url === "/") {
    response.write("Hello from Node.js Server");
    response.end();
  } else if (request.url === "/about") {
    response.write("About Page");
    response.end();
  } else {
    response.write("Page Not Found");
    response.end();
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
