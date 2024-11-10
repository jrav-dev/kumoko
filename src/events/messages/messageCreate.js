const BaseEvent = require("../../utils/structures/BaseEvent");
const StateManager = require("../../utils/StateManager");

module.exports = class MessageCreateEvent extends BaseEvent {
  constructor() {
    super("messageCreate");
    this.connection = StateManager.connection;
  }

  async run(client, message) {
    if (message.author.bot) return;

    const prefix = client.guildSettings.get(message.guild.id).prefix;
    const usedPrefix = message.content.slice(0, prefix.length);

    if (prefix === usedPrefix) {
      const [cmdName, ...cmdArgs] = message.content
        .slice(prefix.length)
        .split(/\s+/);

      const command = client.commands.get(cmdName);

      if (command) {
        command.run(client, message, cmdArgs);
      }
    }
  }
};
