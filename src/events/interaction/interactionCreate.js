const BaseEvent = require("../../utils/structures/BaseEvent");

module.exports = class InteractionCreateEvent extends BaseEvent {
  constructor() {
    super("interactionCreate");
  }

  async run(client, interaction) {
    if (!interaction.isChatInputCommand()) return;

    const command = client.slashCommands.get(interaction.commandName);

    if (!command) return;

    try {
      await command.execute(client, interaction);
    } catch (err) {
      await interaction.reply({
        content: `Se produjo un error al ejecutar este comando.`,
        ephemeral: true,
      });
    }
  }
};
