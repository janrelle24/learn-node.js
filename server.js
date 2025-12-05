const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) =>{
    if(req.url === "/"){
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("hello Backend! Node.js server is up.");
        return;
    }
    if (req.url === "/json") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Hello from /json", time: new Date().toISOString() }));
        return;
    }
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
});

server.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`);
});