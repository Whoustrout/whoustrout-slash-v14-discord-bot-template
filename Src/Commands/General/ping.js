const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const config = require('../../Settings/config.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Bot gecikmesini gösterir'),
    async execute(interaction) {
        const sent = await interaction.reply({ content: 'Ping ölçülüyor...', fetchReply: true });
        const latency = sent.createdTimestamp - interaction.createdTimestamp;

        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle('🏓 Pong!')
            .addFields(
                { name: 'Bot Gecikmesi', value: `${latency}ms`, inline: true },
                { name: 'API Gecikmesi', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true }
            )
            .setTimestamp();

        await interaction.editReply({ content: null, embeds: [embed] });
    },
}; 