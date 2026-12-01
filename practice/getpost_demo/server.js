
const http = require("http");

const server = http.createServer((req, res) => {

    // GET request
    if (req.method === "GET" && req.url === "/users") {

        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");

        res.end(JSON.stringify([
            { id: 1, name: "Rahul" },
            { id: 2, name: "Rudra" }
        ]));

    }

    // POST request
    else if (req.method === "POST" && req.url === "/users") {

        res.statusCode = 201;
        res.setHeader("Content-Type", "application/json");

        res.end(JSON.stringify({
            message: "User created successfully"
        }));

    }

    // Other requests
    else {

        res.statusCode = 404;
        res.end("Route not found");

    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
