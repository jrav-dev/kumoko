const { Client, IntentsBitField, Collection } = require("discord.js");
const { registerCommands, registerEvents } = require("./utils/register");
const StateManager = require("./utils/StateManager");
require("dotenv").config();

const client = new Client({
  intents: [
    IntentsBitField.Flags.Guilds,
    IntentsBitField.Flags.GuildMembers,
    IntentsBitField.Flags.GuildMessages,
    IntentsBitField.Flags.MessageContent,
  ],
});

(async () => {
  await client.login(process.env.TOKEN);
  StateManager.on("ready", () => {
    StateManager.emit("database");
  });

  client.commands = new Collection();
  client.slashCommands = new Collection();
  client.guildSettings = new Collection();
  await registerCommands(client, "../commands");
  await registerEvents(client, "../events");
})();
