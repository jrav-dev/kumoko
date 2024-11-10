const { SlashCommandBuilder } = require("discord.js");
const StateManager = require("../../../utils/StateManager");

const connection = StateManager.connection;

module.exports = {
  data: new SlashCommandBuilder()
    .setName("prefix")
    .setDescription("Info del prefijo")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("set")
        .setDescription("Cambia el prefijo")
        .addStringOption((option) =>
          option
            .setName("prefix")
            .setDescription("Escribe el nuevo prefijo")
            .setRequired(true)
        )
    ),

  async execute(client, interaction) {
    await interaction.deferReply();

    if (interaction.member.id === interaction.guild.ownerID) {
      await interaction.editReply("No tienes permiso para usar ese comando");
      return;
    }

    let newPrefix = interaction.options.getString("prefix");

    try {
      await connection.query(
        `UPDATE guildconfigurable SET prefix = '${newPrefix}' WHERE guildId = '${interaction.guild.id}'`
      );

      await interaction.editReply(`Prefijo actualizado a ${newPrefix}`);
      StateManager.emit("prefixUpdate", interaction.guild.id, newPrefix);
    } catch (err) {
      console.log(err);
      await interaction.editReply(
        `No se pudo actualizar el prefijo a ${newPrefix}`
      );
    }
  },
};
