
const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {

    const requestedFile =
        req.url === "/" ? "index.html" : req.url.slice(1);

    const filePath = path.join(__dirname, requestedFile);

    const contentTypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg"
    };

    fs.readFile(filePath, (error, content) => {

        if (error) {
            res.writeHead(404, {
                "Content-Type": "text/plain"
            });

            res.end("404 - File Not Found");
            return;
        }

        const extension = path.extname(filePath);

        res.writeHead(200, {
            "Content-Type":
                contentTypes[extension] || "application/octet-stream"
        });

        res.end(content);

    });

});

server.listen(3000, () => {
    console.log("Campus Notices server running at http://localhost:3000");
});
