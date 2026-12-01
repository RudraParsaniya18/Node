
const http = require("http");

const server = http.createServer((req, res) => {

    // POST request - Receive user data
    if (req.method === "POST" && req.url === "/users") {

        let body = "";

        // Receive incoming data
        req.on("data", (chunk) => {
            body += chunk.toString();
        });

        // After receiving all data
        req.on("end", () => {

            try {

                // Check if body is empty
                if (body.trim() === "") {
                    res.statusCode = 400;
                    return res.end("Request body is empty");
                }

                // Convert JSON string into JavaScript object
                const user = JSON.parse(body);

                // Print user details in terminal
                console.log("Name:", user.name);
                console.log("Email:", user.email);
                console.log("City:", user.city);

                // Send response
                res.statusCode = 201;
                res.setHeader("Content-Type", "application/json");

                res.end(JSON.stringify({
                    message: "User received successfully",
                    user: user
                }));

            } catch (error) {

                // Handle invalid JSON
                res.statusCode = 400;
                res.end("Invalid JSON data");

            }

        });

    }

    else {
        res.statusCode = 404;
        res.end("Route not found");
    }

});

// Start server
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
