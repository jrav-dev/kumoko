const StateManager = require("../../utils/StateManager");
const BaseEvent = require("../../utils/structures/BaseEvent");

module.exports = class GuildCreateEvent extends BaseEvent {
  constructor() {
    super("guildCreate");
    this.connection = StateManager.connection;
  }

  async run(client, guild) {
    try {
      await this.connection.query(
        `INSERT INTO Guilds (guildId, guildOwnerId) VALUES('${guild.id}', '${guild.ownerId}')`
      );
      await this.connection.query(
        `INSERT INTO GuildConfigurable (guildId) VALUES('${guild.id}')`
      );
    } catch (error) {
      console.log(error);
    }
  }
};
