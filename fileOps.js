//This module will handle reading & writing JSON files.
import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "data.json");

export async function readDB() {
    try {
        const data = await fs.readFile(dbPath, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        return { users: [] }; // default structure
    }
}

export async function writeDB(data) {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}
