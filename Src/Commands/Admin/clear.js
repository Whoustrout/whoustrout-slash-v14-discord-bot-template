const { SlashCommandBuilder, EmbedBuilder, PermissionsBitField } = require('discord.js');
const config = require('../../Settings/config.json');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Belirtilen sayıda mesajı siler')
        .addIntegerOption(option =>
            option.setName('miktar')
                .setDescription('Silinecek mesaj sayısı (1-100)')
                .setRequired(true)),
    async execute(interaction) {
        if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageMessages)) {
            return interaction.reply({ content: '❌ Bu komutu kullanmak için mesajları yönetme yetkisine sahip olmalısınız!', ephemeral: true });
        }
        const amount = interaction.options.getInteger('miktar');
        if (isNaN(amount) || amount < 1 || amount > 100) {
            return interaction.reply({ content: '❌ Lütfen 1-100 arasında geçerli bir sayı girin!', ephemeral: true });
        }
        try {
            const deleted = await interaction.channel.bulkDelete(amount, true);
            const embed = new EmbedBuilder()
                .setColor(config.embedColor)
                .setTitle('🗑️ Mesajlar Silindi')
                .setDescription(`${deleted.size} mesaj başarıyla silindi!`)
                .setTimestamp();
            const confirmationMsg = await interaction.reply({ embeds: [embed] });
            setTimeout(async () => {
                try { await interaction.deleteReply(); } catch {}
            }, 5000);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ Mesajları silerken bir hata oluştu!', ephemeral: true });
        }
    },
}; 