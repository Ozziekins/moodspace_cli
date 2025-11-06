import { readRooms } from "../storage";

export async function listRooms() {
  const rooms = await readRooms();
  if (!rooms.length) {
    console.log("\n no mood rooms have been saved. you can do: moodspace create \"cozy study corner\"\n");
    return;
  }
  console.log("\n your saved mood rooms");
  for (const r of rooms) {
    const palette = r.palette.join(", ");
    console.log(`${r.id}. ${r.name.padEnd(20)} ~ palette: ${palette}`);
  }
  console.log();
}
