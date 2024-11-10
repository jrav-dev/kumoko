const { Collection, REST, Routes } = require("discord.js");
const BaseEvent = require("../../utils/structures/BaseEvent");
const StateManager = require("../../utils/StateManager");
require("dotenv").config();

const rest = new REST({
  version: "10",
}).setToken(process.env.TOKEN);

module.exports = class ReadyEvent extends BaseEvent {
  constructor() {
    super("ready");
    this.connection = StateManager.connection;
  }

  async run(client, message) {
    console.log(`${client.user.tag} esta online.`);

    client.guilds.cache.forEach(async (guild) => {
      const guildId = guild.id;

      this.connection
        .query(`SELECT * FROM guildconfigurable WHERE guildId = ${guildId}`)
        .then((res) => {
          client.guildSettings.set(guildId, res[0][0]);
        })
        .catch((err) => console.log(err));

      const commands = [];
      for (const slashCommand of client.slashCommands) {
        commands.push(slashCommand[1].data.toJSON());
      }

      try {
        await rest.put(
          Routes.applicationGuildCommands(process.env.CLIENT_ID, guildId),
          { body: commands }
        );
      } catch (err) {
        console.log(err);
      }
    });
  }
};
