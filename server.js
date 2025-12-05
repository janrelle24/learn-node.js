/*const http = require("http");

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
});*/
const http = require("http");

const server = http.createServer((req, res) =>{
    if(req.url === "/"){
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("Welcome to my Node.js server!");
    }
    else if(req.url === "/about"){
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html");

        res.end(`
                <html>
                    <head><title>About Me</title></head>
                    <body>
                        <h1>About Me</h1>
                        <p>Hello! My name is <strong>JANRELLE LUBIANO</strong>.</p>
                    </body>
                </html>
            `)
    }
    else if (req.url === "/time") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");

        const now = new Date().toLocaleTimeString();
        res.end("Current server time: " + now);
    }
    else{
        res.statusCode = 404;
        res.end("Page Not Found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});