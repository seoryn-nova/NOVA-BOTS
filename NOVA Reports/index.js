const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits } = require('discord.js');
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
    console.log(`✨ [NOVA REPORTS BOT] Online & Ready as ${client.user.tag}`);
    client.user.setPresence({ 
        activities: [{ name: 'NOVA SPACE Security & Support 🛡️', type: 3 }], 
        status: 'online' 
    });
});

// =====================================================================
// 📌 أمر إرسال لوحة التذاكر والبلاغات (يُكتب مرة واحدة في روم التذاكر)
// =====================================================================
client.on('messageCreate', async message => {
    if (message.content === '!setup-reports' && message.member.permissions.has(PermissionFlagsBits.Administrator)) {
        await message.delete().catch(() => {});

        const embed = new EmbedBuilder()
            .setColor(0x00F0FF)
            .setTitle('🛡️ ── NOVA SPACE | مركز البلاغات والدعم الفني ── 🛡️')
            .setDescription(
                `أهلاً بك  في مركز التذاكر الرسمي  **NOVA SPACE**.\n\n` +
                `إذا واجهتك أي مشكلة أو أردت تقديم بلاغ، يرجى اختيار القسم المناسب من القائمة أدناه لفتح روم خاص بينك وبين الإدارة:\n\n` +
                `• 🐛 **التبليغ عن مشكلة / Bug:** للإبلاغ عن أي ثغرة أو مشكلة تقنية.\n` +
                `• 🛡️ **التبليغ عن هكر / Cheater:** للإبلاغ عن الغشاشين مع إرفاق الأدلة.\n` +
                `• ⚖️ **طلب فك الحظر الظالم / Unban:** إذا تم حظرك وتود مراجعة الإدارة.\n` +
                `• 💬 **الدعم العام:** لأي استفسارات أخرى.`
            )
            .setFooter({ text: 'NOVA SPACE Support Core ⚡' })
            .setColor(0x00F0FF)
            .setImage('https://cdn.discordapp.com/attachments/1561406805354217482/1561407012258979980/NOVA_SPACE_Gaming_Universe.png?ex=6ad8e019&is=6ad78e99&hm=66aa4910b001c0cf13e1dd14ce2502837669cef965d19d7a592ede4cfd5cc4a9')

        const row = new ActionRowBuilder().addComponents(
            new StringSelectMenuBuilder()
                .setCustomId('nova_report_menu')
                .setPlaceholder('📌 اختر نوع البلاغ أو التذكرة من هنا...')
                .addOptions([
                    { label: 'التبليغ عن مشكلة تقنية (Bug)', value: 'bug_report', emoji: '🐛' },
                    { label: 'التبليغ عن هكر / غش (Cheater)', value: 'hacker_report', emoji: '🛡️' },
                    { label: 'طلب مراجعة باند / Unban', value: 'unban_appeal', emoji: '⚖️' },
                    { label: 'الدعم الفني العام والمساعدة', value: 'general_support', emoji: '💬' }
                ])
        );

        await message.channel.send({ embeds: [embed], components: [row] });
    }
});

// =====================================================================
// 🎫 نظام التفاعل (فتح التذكرة + زر الانتقال المباشر)
// =====================================================================
client.on('interactionCreate', async interaction => {
    if (interaction.isStringSelectMenu() && interaction.customId === 'nova_report_menu') {
        const guild = interaction.guild;
        const member = interaction.member;
        const selectedValue = interaction.values[0];

        let categoryName = '';
        if (selectedValue === 'bug_report') categoryName = '🐛・bug';
        else if (selectedValue === 'hacker_report') categoryName = '🛡️・hacker';
        else if (selectedValue === 'unban_appeal') categoryName = '⚖️・unban';
        else categoryName = '💬・support';

        await interaction.deferReply({ ephemeral: true });

        try {
            // إنشاء روم التذكرة السري
            const ticketChannel = await guild.channels.create({
                name: `${categoryName}-${member.user.username}`,
                type: ChannelType.GuildText,
                permissionOverwrites: [
                    { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
                    { id: member.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
                    { id: guild.roles.cache.find(r => r.permissions.has(PermissionFlagsBits.Administrator))?.id || guild.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] }
                ],
            });

            const welcomeTicketEmbed = new EmbedBuilder()
                .setColor(0x00FF99)
                .setTitle(`📌 تذكرة جديدة: ${categoryName}`)
                .setDescription(`مرحباً بك ${member}!\nتم فتح تذكرتك بنجاح. اشرح مشكلتك بالتفصيل و أرفق الأدلة (صور/فيديوهات)، واستخدم الأزرار أدناه للتحكم بالتذكرة.`);

            // أزرار التحكم داخل التذكرة (نداء الادمين، نداء المانجمنت، وقفل التذكرة)
            const controlRow = new ActionRowBuilder().addComponents(
                new ButtonBuilder().setCustomId('call_admin').setLabel('🔔 نداء الادمين').setStyle(ButtonStyle.Primary),
                new ButtonBuilder().setCustomId('call_management').setLabel('⚡ نداء المانجمنت').setStyle(ButtonStyle.Secondary),
                new ButtonBuilder().setCustomId('close_ticket').setLabel('🔒 قفل التذكرة').setStyle(ButtonStyle.Danger)
            );

            await ticketChannel.send({ content: `${member}`, embeds: [welcomeTicketEmbed], components: [controlRow] });

            // زر الانتقال المباشر إلى روم التذكرة في الرد الخاص
            const linkRow = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setLabel('🚀 الانتقال إلى التذكرة فوراً')
                    .setStyle(ButtonStyle.Link)
                    .setURL(`https://discord.com/channels/${guild.id}/${ticketChannel.id}`)
            );

            await interaction.editReply({ content: `✅ تم إنشاء تذكرتك بنجاح!`, components: [linkRow], ephemeral: true });

        } catch (error) {
            console.error('خطأ أثناء فتح التذكرة:', error);
            await interaction.editReply({ content: '❌ حدث خطأ أثناء فتح التذكرة، يرجى إبلاغ الإدارة.', ephemeral: true });
        }
    }

    // =====================================================================
    // 🎛️ معالجة أزرار التحكم داخل التذكرة (نداء وإغلاق)
    // =====================================================================
    if (interaction.isButton()) {
        const { customId, channel, member, guild } = interaction;

        if (customId === 'call_admin') {
            const adminRole = guild.roles.cache.find(r => r.name === 'Admin' || r.name === 'مشرف');
            const pingTarget = adminRole ? `<@&${adminRole.id}>` : '@here';
            await interaction.reply({ content: `🔔 تم استدعاء الادمين بنجاح بواسطة ${member}!\n${pingTarget}` });
        }

        else if (customId === 'call_management') {
            const managementRole = guild.roles.cache.find(r => r.name === 'Management' || r.name === 'إدارة');
            const pingTarget = managementRole ? `<@&${managementRole.id}>` : '@here';
            await interaction.reply({ content: `⚡ تم استدعاء المانجمنت بنجاح بواسطة ${member}!\n${pingTarget}` });
        }

        else if (customId === 'close_ticket') {
            await interaction.reply({ content: '🔒 سيتم إغلاق وحذف هذه التذكرة خلال 5 ثوانٍ...' });
            setTimeout(async () => {
                await channel.delete().catch(() => {});
            }, 5000);
        }
    }
});

client.login(process.env.DISCORD_TOKEN);