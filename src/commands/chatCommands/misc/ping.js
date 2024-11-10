const { EmbedBuilder } = require("discord.js");
const BaseCommand = require("../../../utils/structures/BaseCommand");
const { COLOR_EMBED } = require("../../../utils/const");

module.exports = class PingCommand extends BaseCommand {
  constructor() {
    super("ping", "misc", []);
  }

  async run(client, message) {
    const ping = Date.now() - message.createdTimestamp;

    const embed = new EmbedBuilder()
      .setAuthor({
        name: message.author.username,
        iconURL: message.author.displayAvatarURL({
          dynamic: true,
        }),
      })
      .setColor(COLOR_EMBED)
      .addFields({
        name: "🏓 Pong!",
        value: `Client ${ping}ms\nWebsocket: ${client.ws.ping}ms`,
      })
      .setTimestamp();

    message.reply({
      embeds: [embed],
    });
  }
};
