// express-server.js
/*const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => res.send("Hello Janrelle! (Express)"));
app.get("/json", (req, res) => res.json({ message: "Hello Janrelle! from Express", time: new Date().toISOString() }));

app.listen(PORT, () => console.log(`Express listening at http://localhost:${PORT}`));*/

const express = require("express");
const app = express();

// Home route
app.get("/", (req, res) =>{
    res.send("Welcome to my Node.js server!");
});

// About route (HTML response)
app.get("/about", (req, res) => {
    res.send(`
        <html>
            <head><title>About Me</title></head>
            <body>
                <h1>About Me</h1>
                <p>Hello! My name is <strong>JANRELLE LAMBOYOG LUBIANO</strong>.</p>
            </body>
        </html>
    `);
});

// Time route (plain text)
app.get("/time", (req, res) => {
    const now = new Date().toLocaleTimeString();
    res.send("Current server time: " + now);
});

// 404 route
app.use((req, res) => {
    res.status(404).send("Page Not Found");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});