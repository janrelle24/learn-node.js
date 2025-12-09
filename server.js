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
/*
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
});*/

//module
/*
const http = require("http");
const config = require("./config");

const server = http.createServer((req, res) =>{
    if(req.url === "/"){
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end(`Welcome to ${config.appName} v${config.version} by ${config.author}`);
    }else{
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(config.port, () =>{
    console.log(`${config.appName} running at http://localhost:${config.port}`);
});*/
//module excercise
/*
const http = require("http");
const config = require("./config");
const { greet } = require("./utils");*/
//ES Module
/*
import http from "http";
import { config } from "./config.js";
import { greet } from "./utils.js";

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });

        const greeting = greet(config.author);

        res.end(
            `${greeting}\n` +
            `${config.appName} v${config.version}\n` +
            `Environment: ${config.environment}`
        );
    } 
    else {
        res.writeHead(404);
        res.end("Not Found");
    }
});

server.listen(config.port, () => {
    console.log(`${config.appName} running at http://localhost:${config.port}`);
});*/
import express from "express";
import { readDB, writeDB } from "./fileOps.js";
import { log } from "./logger.js";

const app = express();

// Parse JSON body
app.use(express.json());

// ------------------------
//      ROUTES
// ------------------------

// GET /users
app.get("/users", async (req, res) => {
    log("GET /users");
    const db = await readDB();
    res.json(db.users);
});

// GET /add?name=Janrelle
app.get("/add", async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get("name");

    log(`Attempt to add user: ${name}`);

    if (!name) {
        log("Add failed: name missing");
        return res.status(400).json({ error: "name is required" });
    }

    const db = await readDB();

    const newUser = {
        id: Date.now(),
        name,
        createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    await writeDB(db);

    log(`User added: ${name} (ID: ${newUser.id})`);
    res.json({ message: "User added", user: newUser });
});

// GET /find-user?id=123
app.get("/find-user", async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const id = url.searchParams.get("id");

    log(`Finding user with ID: ${id}`);

    const db = await readDB();
    const user = db.users.find(u => u.id.toString() === id);

    if (!user){
        log(`User not found: ${id}`);
        return res.status(404).json({ error: "User not found" });
    } 

    log(`User found: ${id}`);
    res.json(user);
});

// GET /delete-users
app.get("/delete-users", async (req, res) => {
    log("Deleting all users");

    const db = await readDB();
    db.users = []; // clear users
    await writeDB(db);

    log("All users removed");
    res.json({ message: "All users deleted" });
});


// ------------------------
//     START SERVER
// ------------------------
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
    log("Server started on port 3000");
});

