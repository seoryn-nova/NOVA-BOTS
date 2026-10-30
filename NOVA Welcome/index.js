const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`✨ [NOVA LEGENDARY WELCOME] Online & Ready as ${client.user.tag}`);
    client.user.setPresence({ 
        activities: [{ name: 'NOVA SPACE Universe | Elite Onboarding Active 🪐', type: 3 }], 
        status: 'online' 
    });
});

// =====================================================================
// 🌟 نظام الترحيب الأسطوري (يعمل حصرياً بعد التوثيق لحماية السيرفر)
// =====================================================================
client.on('guildMemberUpdate', async (oldMember, newMember) => {
    const verifiedRoleName = 'Members'; // اسم رتبة التوثيق الرسمية في سيرفرك

    const hadRole = oldMember.roles.cache.some(r => r.name === verifiedRoleName);
    const hasRole = newMember.roles.cache.some(r => r.name === verifiedRoleName);

    // إذا حصل العضو على رتبة Member للتو (اجتاز التحقق بنجاح)
    if (!hadRole && hasRole) {
const welcomeChannel = newMember.guild.channels.cache.get('1561159579130138634');

        if (!welcomeChannel) return;

        // تصميم إمبيد (Embed) خارق ومبهر بصرياً
        const legendaryEmbed = new EmbedBuilder()
            .setColor(0x00F0FF) // لون النيون الفضي/الأزرق الخاص بمجرات الفضاء
            .setTitle('🪐✨ ── OFFICIAL NOVA EXPLORER VERIFIED ── ✨🪐')
            .setDescription(
                `أهلاً بك يا ${newMember} في مجتمعنا  **NOVA SPACE**! 🌌\n\n` +
                `لقد اجتازت بنجاح بوابات التحقق الأمنية، وأصبحت رسمياً جزءاً من أفضل مجتمع ألعاب .\n\n` +
                `🎮 **عالمك الخاص بالألعاب متاحة لك الآن:**\n` +
                `• ⚽ **eFootball Mobile:** بطولات وتحديات ممتعة.\n` +
                `• 🔥 **Free Fire:** رومات سولو وسكواد بأقوى تنظيم.\n` +
                `• ⛏️ **Minecraft:** سيرفر السرفايفل والبناء .\n\n` +
                `📌 **الخطوة التالية لإثبات جدارتك:**\n` +
                `توجه فوراً إلى رومات الألعاب، تفاعل مع اللاعبين، واستعد للبطولات القادمة!`
            )
            .setThumbnail(newMember.user.displayAvatarURL({ dynamic: true, size: 512 }))
            .setImage('https://cdn.discordapp.com/attachments/1561406805354217482/1562209761024413798/NOVA_SPACE_Community_Welcome_Banner.png?ex=6ad928b7&is=6ad7d737&hm=cada95a5df9d7727cec684c6a70e7eff8b41e8ab24dede3e2c4d1e9444ebf2b8') // بانر فضائي احترافي متحرك/ثابت يعطي مظهراً مذهلاً
            .setFooter({ 
                text: `NOVA SPACE Security & Experience Core • العضو رقم #${newMember.guild.memberCount}`, 
                iconURL: newMember.guild.iconURL({ dynamic: true }) 
            })
            .setTimestamp();

        // أزرار تفاعلية سريعة تظهر تحت رسالة الترحيب
// أزرار تفاعلية سريعة تظهر تحت رسالة الترحيب
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setLabel('🎮 قوانين الألعاب')
                    .setStyle(ButtonStyle.Link)
                    .setURL('https://discord.com/channels/1561131858618613790/1561154454945013790'), // تم تعديل url إلى URL
                new ButtonBuilder()
                    .setLabel('🚀  الابلاغ عن مشكل')
                    .setStyle(ButtonStyle.Link)
                    .setURL('https://discord.com/channels/1561131858618613790/1561160812515688458')  // تم تعديل url إلى URL
            );

        try {
            await welcomeChannel.send({ 
                content: `🎉 تهانينا لانضمامك الى مجتمعنا ${newMember} إلى صفوفنا الرسمية!`, 
                embeds: [legendaryEmbed],
                components: [row]
            });
        } catch (error) {
            console.error('فشل إرسال رسالة الترحيب :', error);
        }
    }
});

// =====================================================================
// 🚪 نظام تسجيل المغادرة الفاخر (Leave Logger)
// =====================================================================
client.on('guildMemberRemove', async member => {
const leaveChannel = member.guild.channels.cache.get('1562213903470166177');

    if (leaveChannel) {
        const leaveEmbed = new EmbedBuilder()
            .setColor(0xFF0055)
            .setTitle('🚀 ── EXPLORER DEPARTURE ── 🚪')
            .setDescription(`غادر أحد الأعظاء السيرفر  **NOVA SPACE**:\n👤 **العضو:** ${member.user.tag} (${member.id})\n\nيدو فيه مدى الحياة  .`)
            .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
            .setTimestamp();

        await leaveChannel.send({ embeds: [leaveEmbed] }).catch(() => {});
    }
});

client.login(process.env.DISCORD_TOKEN);