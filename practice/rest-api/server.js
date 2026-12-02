const http = require("http");

let users = [
    { id: 1, name: "Rahul", email: "rahul@gmail.com" },
    { id: 2, name: "Rudra", email: "rudra@gmail.com" }
];

const server = http.createServer((req, res) => {

    const url = new URL(req.url, "http://localhost:3000");

    res.setHeader("Content-Type", "application/json");

    // GET - Get all users
    if (req.method === "GET" && url.pathname === "/users") {

        res.statusCode = 200;
        res.end(JSON.stringify(users));

    }

    // GET - Get single user
    else if (req.method === "GET" && url.pathname.startsWith("/users/")) {

        const id = Number(url.pathname.split("/")[2]);

        const user = users.find((u) => u.id === id);

        if (user) {
            res.statusCode = 200;
            res.end(JSON.stringify(user));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "User not found" }));
        }

    }

    // POST - Create user
    else if (req.method === "POST" && url.pathname === "/users") {

        let body = "";

        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        req.on("end", () => {

            try {
                const newUser = JSON.parse(body);

                newUser.id = users.length
                    ? Math.max(...users.map((u) => u.id)) + 1
                    : 1;

                users.push(newUser);

                res.statusCode = 201;
                res.end(JSON.stringify({
                    message: "User created successfully",
                    user: newUser
                }));

            } catch (error) {
                res.statusCode = 400;
                res.end(JSON.stringify({ message: "Invalid JSON" }));
            }

        });

    }

    // DELETE - Delete user
    else if (req.method === "DELETE" && url.pathname.startsWith("/users/")) {

        const id = Number(url.pathname.split("/")[2]);

        const userExists = users.some((u) => u.id === id);

        if (userExists) {

            users = users.filter((u) => u.id !== id);

            res.statusCode = 200;
            res.end(JSON.stringify({ message: "User deleted successfully" }));

        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "User not found" }));
        }

    }

    else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Route not found" }));
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});