const http = require("http");

const server = http.createServer((req, res) => {

    res.statusCode = 200;

    res.setHeader("Content-Type", "text/plain");

    res.write("Hello ");
    res.write("from Node.js");

    res.end();

});

server.listen(3000);