const { SlashCommandBuilder, EmbedBuilder, REST, Routes } = require('discord.js');
const config = require('../../Settings/config.json');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Tüm komutları gösterir'),
    async execute(interaction) {
        // Komutları dinamik olarak oku
        const commandsDir = path.join(__dirname, '..');
        let commandList = [];
        const categories = fs.readdirSync(commandsDir).filter(f => fs.statSync(path.join(commandsDir, f)).isDirectory());
        for (const category of categories) {
            const categoryPath = path.join(commandsDir, category);
            const files = fs.readdirSync(categoryPath).filter(f => f.endsWith('.js'));
            for (const file of files) {
                try {
                    const cmd = require(path.join(categoryPath, file));
                    if (cmd.data && cmd.data.name && cmd.data.description) {
                        commandList.push({
                            name: cmd.data.name,
                            description: cmd.data.description,
                            category: category
                        });
                    }
                } catch {}
            }
        }
        
        // Guild komutlarını al
        const rest = new REST({ version: '10' }).setToken(config.token);
        let guildCommands = [];
        
        try {
            guildCommands = await rest.get(
                Routes.applicationGuildCommands(config.clientId, config.guildId)
            );
        } catch (error) {
            console.error('❌ Guild komutları alınırken hata:', error);
        }
        
        // Kategorilere göre grupla ve ID'leri eşleştir
        const grouped = {};
        for (const cmd of commandList) {
            if (!grouped[cmd.category]) grouped[cmd.category] = [];
            
            // Komut ID'sini bul
            const commandId = guildCommands.find(c => c.name === cmd.name)?.id || '';
            
            grouped[cmd.category].push({
                ...cmd,
                id: commandId
            });
        }
        
        const embed = new EmbedBuilder()
            .setColor(config.embedColor)
            .setTitle('🤖 Bot Komutları')
            .setDescription('İşte tüm mevcut slash komutlar:')
            .setTimestamp();
            
        for (const [category, cmds] of Object.entries(grouped)) {
            const commandList = cmds.map(cmd => {
                if (cmd.id) {
                    return `</${cmd.name}:${cmd.id}> - ${cmd.description}`;
                } else {
                    return `\`/${cmd.name}\` - ${cmd.description}`;
                }
            }).join('\n');
            
            embed.addFields({
                name: `${category} Komutları`,
                value: commandList,
                inline: false
            });
        }
        
        await interaction.reply({ embeds: [embed], flags: 64 });
    },
}; 