const { 
    Client, GatewayIntentBits, EmbedBuilder, PermissionsBitField 
} = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildModeration,
        GatewayIntentBits.GuildVoiceStates
    ]
});

// قواعد بيانات الذاكرة المؤقتة لأنظمة الحماية الذكية
const spamTracker = new Map();
const mentionTracker = new Map();

client.once('ready', () => {
    console.log(`🛡️ [NOVA ULTIMATE SECURITY] Online & Protecting Server as ${client.user.tag}`);
    client.user.setPresence({ 
        activities: [{ name: 'NOVA SPACE | Ultimate Security Shield Active 🔒', type: 3 }], 
        status: 'dnd' 
    });
});

// =====================================================================
// 🛡️ قسم الحماية التلقائية الشاملة (Automatic Security & Anti-Exploit)
// =====================================================================
client.on('messageCreate', async message => {
    if (message.author.bot || !message.guild) return;

    const member = message.member;
    if (!member) return;

    // استثناء الإدارة العليا من فلاتر الحماية
    if (member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

    const content = message.content.toLowerCase();

    // 1. مانع روابط ديسكورد والدعوات الخارجية (Anti-Invite & External Links)
    if (content.includes('discord.gg/') || content.includes('discord.com/invite/') || content.includes('invite.gg/')) {
        try {
            await message.delete();
            const warning = await message.channel.send(`🛡️ **[NOVA SECURITY]** ${message.author}, ممنوع منعاً باتاً نشر روابط سيرفرات أو دعوات خارجية هنا!`);
            setTimeout(() => warning.delete().catch(() => {}), 4000);
            return;
        } catch (e) {
            console.error('فشل حذف رابط الدعوة:', e);
        }
    }

    // 2. مانع التاغات الجماعية الوهمية (Anti-Mass Mention Shield)
    if (message.mentions.users.size > 4 || message.mentionEveryone) {
        try {
            await message.delete();
            await member.timeout(10 * 60 * 1000, 'محاولة عمل تاغات جماعية عشوائية (Anti-Mass Mention)');
            const alert = await message.channel.send(`🚨 **[NOVA SECURITY]** تم إسكات العضو ${message.author} لمدة 10 دقائق لتجاوز حد الإشارة الجماعية.`);
            setTimeout(() => alert.delete().catch(() => {}), 5000);
            return;
        } catch (e) {
            console.error('خطأ في معالجة التاغات الجماعية:', e);
        }
    }

    // 3. مانع السبام والرسائل المتكررة السريعة (Advanced Anti-Spam / Anti-Flood)
    const userId = message.author.id;
    const now = Date.now();

    if (!spamTracker.has(userId)) {
        spamTracker.set(userId, { count: 1, lastTime: now });
    } else {
        const userData = spamTracker.get(userId);
        if (now - userData.lastTime < 2500) { // أقل من 2.5 ثانية بين الرسائل
            userData.count++;
            userData.lastTime = now;

            if (userData.count >= 4) {
                try {
                    await member.timeout(5 * 60 * 1000, 'السبام السريع وإغراق الشات (Anti-Spam Engine)');
                    const spamAlert = await message.channel.send(`🚨 **[NOVA SHIELD]** تم إسكات العضو ${message.author} لمدة 5 دقائق بسبب السبام المتكرر.`);
                    setTimeout(() => spamAlert.delete().catch(() => {}), 5000);
                    spamTracker.delete(userId);
                    return;
                } catch (err) {
                    console.error('فشل تطبيق التايم آوت للسبام:', err);
                }
            }
        } else {
            userData.count = 1;
            userData.lastTime = now;
        }
    }
});

// =====================================================================
// 🚨 رصد الحسابات الوهمية وهجمات الغارات (Anti-Alt & Anti-Raid Shield)
// =====================================================================
client.on('guildMemberAdd', async member => {
    const accountAgeDays = (Date.now() - member.user.createdTimestamp) / (1000 * 60 * 60 * 24);

    // إذا كان الحساب أُنشئ منذ أقل من 24 ساعة (حساب وهمي مشبوه)
    if (accountAgeDays < 1) {
        try {
            const logChannel = member.guild.channels.cache.find(c => c.name === 'security-logs' || c.name === 'reports' || c.name === 'logs');
            if (logChannel) {
                const embed = new EmbedBuilder()
                    .setTitle('⚠️ [NOVA SECURITY] رصد حساب جديد مشبوه جداً (Anti-Alt)')
                    .setDescription(`العضو الجديد: ${member} (${member.user.tag})\nعمر الحساب: أقل من 24 ساعة!\nتم تفعيل المراقبة الأمنية المشددة عليه.`)
                    .setColor(0xFF0000)
                    .setTimestamp();
                await logChannel.send({ embeds: [embed] });
            }
        } catch (e) {
            console.error('خطأ في إرسال سجل الحساب الوهمي:', e);
        }
    }
});

// =====================================================================
// ⚙️ أوامر السيطرة الأمنية والإدارة السيادية (Sovereign Security Commands)
// =====================================================================
client.on('messageCreate', async message => {
    if (message.author.bot || !message.guild) return;

    const member = message.member;
    if (!member) return;

    const args = message.content.trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // فحص صلاحيات المشرفين لباقي أوامر الحماية والإدارة
    const isAdmin = member.permissions.has(PermissionsBitField.Flags.Administrator);
    if (!isAdmin) return;

    // 1. أمر مساعدة الحماية
    if (command === '!security' || command === '!sec') {
        const secEmbed = new EmbedBuilder()
            .setTitle('🛡️ NOVA SPACE — SECURITY COMMAND CENTER 🛡️')
            .setDescription('لوحة التحكم الخاصة بنظام الحماية السيادي لإدارة أمن السيرفر:')
            .setColor(0x00F0FF)
            .addFields(
                { name: '🔒 أوامر الطوارئ', value: '`!lockdown` - قفل القناة طارئاً\n`!unlock` - فك قفل القناة' },
                { name: '🧹 التنظيف والإدارة', value: '`!clear [عدد]` - مسح الرسائل الذكي (1-100)' },
                { name: '⚖️ العقوبات الفورية', value: '`!ban [@user]` - حظر نهائي\n`!kick [@user]` - طرد العضو\n`!timeout [@user] [دقيقة]` - إسكات مؤقت' }
            )
            .setFooter({ text: 'NOVA SECURITY — Absolute Protection 🌌' });

        return message.channel.send({ embeds: [secEmbed] });
    }

    // 2. أمر قفل القناة طارئاً (Lockdown)
    if (command === '!lockdown') {
        try {
            await message.channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: false });
            return message.reply('🔒 **[NOVA SECURITY]** تم تفعيل قفل الطوارئ في هذه القناة بنجاح!');
        } catch (e) {
            return message.reply('❌ فشل تنفيذ أمر قفل القناة.');
        }
    }

    // 3. أمر فك القفل (Unlock)
    if (command === '!unlock') {
        try {
            await message.channel.permissionOverwrites.edit(message.guild.roles.everyone, { SendMessages: null });
            return message.reply('🔓 **[NOVA SECURITY]** تم إلغاء حالة الطوارئ وفتح القناة بنجاح.');
        } catch (e) {
            return message.reply('❌ فشل تنفيذ أمر فك القفل.');
        }
    }

    // 4. أمر مسح الرسائل الذكي (Clear)
    if (command === '!clear') {
        const count = parseInt(args[0]);
        if (isNaN(count) || count < 1 || count > 100) {
            return message.reply('⚠️ يرجى تحديد عدد صحيح للمسح بين 1 و 100 (مثال: `!clear 50`).');
        }
        try {
            await message.delete().catch(() => {});
            const deleted = await message.channel.bulkDelete(count, true);
            const msg = await message.channel.send(`🧹 تم تنظيف وإزالة **${deleted.size}** رسالة بنجاح بواسطة درع الحماية.`);
            setTimeout(() => msg.delete().catch(() => {}), 4000);
        } catch (e) {
            return message.reply('❌ لا يمكنني مسح الرسائل الأقدم من 14 يوماً بسبب قيود ديسكورد.');
        }
    }

    // 5. أمر الحظر (Ban)
    if (command === '!ban') {
        const target = message.mentions.members.first();
        if (!target) return message.reply('⚠️ يرجى الإشارة إلى العضو المراد حظره (مثال: `!ban @User`).');
        try {
            await target.ban({ reason: `بواسطة المشرف الأمني ${message.author.tag}` });
            return message.reply(`🔨 تم حظر العضو ${target.user.tag} من السيرفر نهائياً.`);
        } catch (e) {
            return message.reply('❌ لا يمكنني حظر هذا العضو، تأكد أن رتبة البوت أعلى منه.');
        }
    }

    // 6. أمر الطرد (Kick)
    if (command === '!kick') {
        const target = message.mentions.members.first();
        if (!target) return message.reply('⚠️ يرجى الإشارة إلى العضو المراد طرده.');
        try {
            await target.kick(`بواسطة المشرف ${message.author.tag}`);
            return message.reply(`👢 تم طرد العضو ${target.user.tag} بنجاح.`);
        } catch (e) {
            return message.reply('❌ لا يمكنني طرد هذا العضو.');
        }
    }

    // 7. أمر الإسكات المؤقت (Timeout)
    if (command === '!timeout') {
        const target = message.mentions.members.first();
        const minutes = parseInt(args[1]);
        if (!target || isNaN(minutes)) {
            return message.reply('⚠️ الاستخدام الصحيح: `!timeout @User [عدد الدقائق]`');
        }
        try {
            await target.timeout(minutes * 60 * 1000, `بواسطة ${message.author.tag}`);
            return message.reply(`🔇 تم إسكات العضو ${target.user.tag} لمدة **${minutes}** دقيقة.`);
        } catch (e) {
            return message.reply('❌ حدث خطأ أثناء تطبيق الإسكات.');
        }
    }
});

client.login(process.env.DISCORD_TOKEN);