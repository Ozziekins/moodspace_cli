import { readRooms, writeRooms } from "../storage";
import { buildSuggestion, printSuggestion } from "./suggest";
import { MoodRoom } from "../types";

export async function createRoom(name: string) {
  const rooms = await readRooms();
  const base = buildSuggestion(name);
  const newRoom: MoodRoom = {
    id: rooms.length ? Math.max(...rooms.map(r => r.id)) + 1 : 1,
    createdAt: new Date().toISOString(),
    ...base
  };
  rooms.push(newRoom);
  await writeRooms(rooms);
  console.log(`\n new mood saved: ${name} (id: ${newRoom.id})`);
  printSuggestion(base);
}
