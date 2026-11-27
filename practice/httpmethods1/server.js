
const http = require("http");

const server = http.createServer((req, res) => {

    // GET - Fetch users
    if (req.method === "GET" && req.url === "/users") {
        res.statusCode = 200;
        res.end("All users fetched successfully");
    }

    // POST - Create user
    else if (req.method === "POST" && req.url === "/users") {
        res.statusCode = 201;
        res.end("User created successfully");
    }

    // PUT - Replace user
    else if (req.method === "PUT" && req.url === "/users/1") {
        res.statusCode = 200;
        res.end("User replaced successfully");
    }

    // PATCH - Partially update user
    else if (req.method === "PATCH" && req.url === "/users/1") {
        res.statusCode = 200;
        res.end("User updated successfully");
    }

    // DELETE - Delete user
    else if (req.method === "DELETE" && req.url === "/users/1") {
        res.statusCode = 200;
        res.end("User deleted successfully");
    }

    // Default - Not found
    else {
        res.statusCode = 404;
        res.end("Route not found");
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
