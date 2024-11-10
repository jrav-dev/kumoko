const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const { COLOR_EMBED } = require("../../../utils/const");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("avatar")
    .setDescription("Muestra el avatar de un usuario")
    .addUserOption((option) =>
      option.setName("usuario").setDescription("Usuario a ver su avatar.")
    ),

  async execute(client, interaction) {
    await interaction.deferReply();

    const user = interaction.options.get("usuario")?.user || interaction.user;

    const embed = new EmbedBuilder()
      .setAuthor({
        name: interaction.user.username,
        iconURL: interaction.user.displayAvatarURL({
          dynamic: true,
        }),
      })
      .setTitle(`Avatar de ${user.username}`)
      .setImage(user.displayAvatarURL({ dynamic: true, size: 2048 }))
      .setColor(COLOR_EMBED)
      .addFields({
        name: "Formatos",
        value: `[PNG](${user.displayAvatarURL({
          extension: "png",
          size: 2048,
        })}) | [JPG](${user.displayAvatarURL({
          extension: "jpg",
          size: 2048,
        })}) | [WEBP](${user.displayAvatarURL({
          extension: "webp",
          size: 2048,
        })})`,
      })
      .setTimestamp();

    interaction.editReply({
      embeds: [embed],
    });
  },
};
