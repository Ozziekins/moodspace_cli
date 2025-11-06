import { readRooms } from "../storage";

export async function viewRoom(id: number) {
  const rooms = await readRooms();
  const r = rooms.find(x => x.id === id);
  if (!r) {
    console.error(`\n room with id=${id} not found :( \n`);
    return;
  }
  console.log(`\n🔎 mood room #${r.id}: ${r.name}
created: ${new Date(r.createdAt).toLocaleString()}
theme:   ${r.theme}
palette: ${r.palette.join(", ")}
light:   ${r.lighting}
furniture:   ${r.furniture.join(" + ")}
accent:  ${r.accent}
vibe:    ${r.vibe}\n`);
}
