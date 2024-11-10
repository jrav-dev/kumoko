const path = require("path");
const fs = require("fs");
const BaseCommand = require("./structures/BaseCommand");
const BaseEvent = require("./structures/BaseEvent");

async function registerCommands(client, dir = "") {
  const filePath = path.join(__dirname, dir);
  const files = fs.readdirSync(filePath, { withFileTypes: true });

  for (const file of files) {
    const _filePath = path.join(filePath, file.name);

    if (file.isDirectory()) {
      registerCommands(client, path.join(dir, file.name));
    }

    if (_filePath.endsWith(".js")) {
      const Command = require(_filePath);

      if (Command.prototype instanceof BaseCommand) {
        const cmd = new Command();
        client.commands.set(cmd.name, cmd);
      } else {
        client.slashCommands.set(Command.data.name, Command);
      }
    }
  }
}

async function registerEvents(client, dir = "") {
  const filePath = path.join(__dirname, dir);
  const files = fs.readdirSync(filePath, { withFileTypes: true });

  for (const file of files) {
    const _filePath = path.join(filePath, file.name);

    if (file.isDirectory()) {
      registerEvents(client, path.join(dir, file.name));
    }

    if (_filePath.endsWith(".js")) {
      const Event = require(_filePath);

      if (Event.prototype instanceof BaseEvent) {
        const event = new Event();
        client.on(event.name, event.run.bind(event, client));
      }
    }
  }
}

module.exports = { registerCommands, registerEvents };
