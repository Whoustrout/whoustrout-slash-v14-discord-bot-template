const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../Settings/config.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('avatar')
        .setDescription('Kullanıcının avatarını gösterir')
        .addUserOption(option =>
            option.setName('kullanici')
                .setDescription('Avatarı gösterilecek kullanıcı')
                .setRequired(false)),
    async execute(interaction) {
        const user = interaction.options.getUser('kullanici') || interaction.user;

        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle(`${user.username} Avatar`)
            .setImage(user.displayAvatarURL({ size: 1024, dynamic: true }))
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    },
}; 