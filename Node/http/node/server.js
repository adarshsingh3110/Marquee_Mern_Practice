const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    // Home Route
    if (req.url === "/") {
        const filePath = path.join(__dirname, "public", "index.html");
        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end("Internal Server Error");
                return;
            }
            res.setHeader("Content-Type", "text/html");
            res.end(data);
        });
    } else if (req.url === "/about") {
        const filePath = path.join(__dirname, "public", "about.html");
        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end("Internal Server Error");
                return;
            }
            res.setHeader("Content-Type", "text/html");
            res.end(data);
        });
    } else if (req.url === "/students") {
        const filePath = path.join(__dirname, "data", "students.json");
        fs.readFile(filePath, "utf-8", (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end("Internal Server Error");
                return;
            }
            res.setHeader("Content-Type", "application/json");
            res.end(data);
        });
    } else {
        res.statusCode = 404;
        res.end("404 Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});