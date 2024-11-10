const StateManager = require("../../utils/StateManager");
const BaseEvent = require("../../utils/structures/BaseEvent");

module.exports = class GuildDeleteEvent extends BaseEvent {
  constructor() {
    super("guildDelete");
    this.connection = StateManager.connection;
  }

  async run(client, guild) {
    try {
      await this.connection.query(
        `DELETE FROM Guilds WHERE guildId = ('${guild.id}')`
      );
      await this.connection.query(
        `DELETE FROM guildconfigurable WHERE guildId = ('${guild.id}')`
      );
      console.log(`Removed from db.`);
    } catch (err) {
      console.log(err);
    }
  }
};
