const http = require("http");
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type" : "text/plain"  });
    res.end("welcome to my node js server");

})
server.listen(3000, () => {
    console.log("server started on port 3000")
})