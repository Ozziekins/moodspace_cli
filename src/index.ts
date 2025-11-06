#!/usr/bin/env node
import readline from "node:readline";
import { buildSuggestion, printSuggestion } from "./commands/suggest";
import { createRoom } from "./commands/create";
import { listRooms } from "./commands/list";
import { viewRoom } from "./commands/view";

function showHelp() {
  console.log(`
    mood.space cli
    ----------------
    commands:
      suggest                  : generate a random mood suggestion
      create <name>            : create & save a mood with that name
      list                     : list all saved moods
      view <id>                : view a saved mood by id
      help                     : show this help message
      stop                     : exit the cli
`);
}

async function handleCommand(input: string): Promise<boolean> {
  const [cmd, ...rest] = input.trim().split(" ");
  switch (cmd.toLowerCase()) {
    case "suggest": {
      const name = rest.join(" ") || "nameless room";
      const s = buildSuggestion(name);
      printSuggestion(s);
      break;
    }
    case "create": {
      const name = rest.join(" ");
      if (!name) {
        console.error("❗could you add a name, like: create calm corner");
        break;
      }
      await createRoom(name);
      break;
    }
    case "list":
      await listRooms();
      break;
    case "view": {
      const id = Number(rest[0]);
      if (!Number.isFinite(id)) {
        console.error("❗could you add an id, like: view 1");
        break;
      }
      await viewRoom(id);
      break;
    }
    case "help":
      showHelp();
      break;
    case "stop":
    case "exit":
    case "quit":
      console.log("bye, thank you for using mood.space👋🏾 !");
      return false;
    case "":
      break;
    default:
      console.log("we don't know that command. please enter 'help' to see options.");
  }
  return true;
}

async function main() {
  console.log(`
        welcome to mood.space cli
        --------------------------------------------
        create, view, and explore interior mood ideas.
        type 'help' to see available commands.
        type 'stop' to exit.
`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "moodspace> "
  });

  rl.prompt();

  for await (const line of rl) {
    const keepRunning = await handleCommand(line);
    if (!keepRunning) break;
    rl.prompt();
  }

  rl.close();
}

main().catch((err) => {
  console.error("got an error:", err);
  process.exit(1);
});
