import { timeEnd, timeStamp } from "console";
import emitter from "./eventEmitter.js";
import fs from "fs/promises";

//listen for "log" events
emitter.on("log", async (message) =>{
    const timestamp = new Date().toISOString();
    const line = `${timeStamp} - ${message}\n`;

    // Append log to logs.txt
    await fs.appendFile("logs.txt", line);

    console.log("[LOGGED]:", message);
});

// Function your server can call
export function log(message) {
    emitter.emit("log", message);
}