import fs from "node:fs/promises";
import path from "node:path";
import { MoodRoom } from "./types";

const DB_PATH = path.resolve(process.cwd(), "rooms.json");

export async function readRooms(): Promise<MoodRoom[]> {
  try {
    const buf = await fs.readFile(DB_PATH, "utf-8");
    const data = JSON.parse(buf) as MoodRoom[];
    return Array.isArray(data) ? data : [];
  } catch (err: any) {
    if (err.code === "ENOENT") return []; 
    console.error("failed to read rooms.json:", err.message);
    return [];
  }
}

export async function writeRooms(rooms: MoodRoom[]): Promise<void> {
  const text = JSON.stringify(rooms, null, 2);
  await fs.writeFile(DB_PATH, text, "utf-8");
}
