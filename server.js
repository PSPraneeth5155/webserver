// Import required modules
const http = require("http");
const fs = require("fs");
const path = require("path");

// Define host and port
const hostname = "127.0.0.1";
const port = 3000;

// Create server
const server = http.createServer((req, res) => {
  // Serve the HTML file on the home page
  if (req.url === "/" || req.url === "/index.html") {
    const filePath = path.join(__dirname, "index.html");
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "text/plain");
        res.end("Error loading the page.");
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");
        res.end(data);
      }
    });
  } 
  // Serve CSS file when requested
  else if (req.url === "/style.css") {
    const cssPath = path.join(__dirname, "style.css");
    fs.readFile(cssPath, (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error loading CSS.");
      } else {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/css");
        res.end(data);
      }
    });
  } 
  // 404 Page
  else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>404 Not Found</h1>");
  }
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`✅ Server running at http://${hostname}:${port}/`);
});
