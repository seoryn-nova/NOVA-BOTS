const { 
    Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, 
    ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, 
    TextInputStyle, ChannelType, PermissionFlagsBits 
} = require('discord.js');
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
    console.log(`✨ [NOVA CREATOR PARTNERSHIPS] Online as ${client.user.tag}`);
    client.user.setPresence({ 
        activities: [{ name: 'NOVA Creator Program | 🌟', type: 3 }], 
        status: 'online' 
    });
});

// =====================================================================
// 🌟 أمر نشر لوحة تقديم الشراكات لصناع المحتوى
// =====================================================================
client.on('messageCreate', async message => {
    if (message.content === '!setup-partners' && message.member.permissions.has(PermissionFlagsBits.Administrator)) {
        await message.delete().catch(() => {});

        const embed = new EmbedBuilder()
            .setColor(0xFFD700)
            .setTitle('🌟 ── NOVA SPACE | برنامج شراكات صناع المحتوى ── 🌟')
            .setDescription(
                `مرحباً بك يا مبدع! هل تنشئ محتوى عن ألعابنا (**eFootball, Free Fire, Minecraft**)؟ 🎮\n\n` +
                `انضم إلى **برنامج شركاء NOVA SPACE** واحصل على مميزات حصرية داخل السيرفر واللعبة مقابل الترويج لمجتمعنا!\n\n` +
                `👑 **مميزات الشركاء المقبولين:**\n` +
                `• رتبة خاصة (\`🌟・NOVA Creator\`).\n` +
                `• نشر فيديوهاتك وبثوثك في قناة الإعلانات الرسمية.\n` +
                `• رتب ومميزات حصرية داخل سيرفرات الألعاب .\n\n` +
                `📌 **قدم طلبك الآن عبر الضغط على الزر أدناه وملء الاستمارة!**`
            )
            .setFooter({ text: 'NOVA Creator Experience Core ⚡' })
            .setColor(0x00F0FF)
            .setImage('https://cdn.discordapp.com/attachments/1561406805354217482/1561407012258979980/NOVA_SPACE_Gaming_Universe.png?ex=6ad8e019&is=6ad78e99&hm=66aa4910b001c0cf13e1dd14ce2502837669cef965d19d7a592ede4cfd5cc4a9')

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId('apply_partner')
                .setLabel('✨ تقديم طلب شراكة (صناع المحتوى)')
                .setStyle(ButtonStyle.Success)
        );

        await message.channel.send({ embeds: [embed], components: [row] });
    }
});

// =====================================================================
// 📝 معالجة زر التقديم وفتح الاستمارة (Modal)
// =====================================================================
client.on('interactionCreate', async interaction => {
    if (interaction.isButton() && interaction.customId === 'apply_partner') {
        const modal = new ModalBuilder()
            .setCustomId('partner_modal')
            .setTitle('🌟 استمارة شراكة صناع المحتوى');

        const platformInput = new TextInputBuilder()
            .setCustomId('platform')
            .setLabel('ما هي منصتك الأساسية؟')
            .setStyle(TextInputStyle.Short)
            .setPlaceholder('مثال: YouTube / TikTok / Kick')
            .setRequired(true);

        const linkInput = new TextInputBuilder()
            .setCustomId('channel_link')
            .setLabel('رابط قناتك أو حسابك الرسمي')
            .setStyle(TextInputStyle.Short)
            .setPlaceholder('https://...')
            .setRequired(true);

        const statsInput = new TextInputBuilder()
            .setCustomId('stats')
            .setLabel('المتابعين ومتوسط المشاهدات')
            .setStyle(TextInputStyle.Short)
            .setPlaceholder('1K views/ 5K subscribe')
            .setRequired(true);

        const gameInput = new TextInputBuilder()
            .setCustomId('main_game')
            .setLabel('ما هي اللعبة التي تصنع عنها المحتوى؟')
            .setStyle(TextInputStyle.Short)
            .setPlaceholder('eFootball / Free Fire / Minecraft')
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(platformInput),
            new ActionRowBuilder().addComponents(linkInput),
            new ActionRowBuilder().addComponents(statsInput),
            new ActionRowBuilder().addComponents(gameInput)
        );

        await interaction.showModal(modal);
    }

    // =====================================================================
    // 📩 استلام بيانات الاستمارة وإنشاء روم التذكرة للطلب
    // =====================================================================
    if (interaction.isModalSubmit() && interaction.customId === 'partner_modal') {
        await interaction.deferReply({ ephemeral: true });

        const platform = interaction.fields.getTextInputValue('platform');
        const channelLink = interaction.fields.getTextInputValue('channel_link');
        const stats = interaction.fields.getTextInputValue('stats');
        const mainGame = interaction.fields.getTextInputValue('main_game');

        const guild = interaction.guild;
        const member = interaction.member;

        try {
            const ticketChannel = await guild.channels.create({
                name: `🤝・partner-${member.user.username}`,
                type: ChannelType.GuildText,
                permissionOverwrites: [
                    { id: guild.id, deny: [PermissionFlagsBits.ViewChannel] },
                    { id: member.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
                    { id: guild.roles.cache.find(r => r.permissions.has(PermissionFlagsBits.Administrator))?.id || guild.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] }
                ]
            });

            const applicationEmbed = new EmbedBuilder()
                .setColor(0xFFD700)
                .setTitle(`🌟 طلب شراكة جديد | ${member.user.tag}`)
                .addFields(
                    { name: '📺 المنصة الأساسية:', value: platform, inline: true },
                    { name: '🎮 اللعبة المستهدفة:', value: mainGame, inline: true },
                    { name: '📊 الإحصائيات:', value: stats, inline: true },
                    { name: '🔗 رابط القناة/الحساب:', value: channelLink, inline: false }
                )
                .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
                .setFooter({ text: 'يرجى من الإدارة مراجعة الطلب والرد على المبدع.' })
                .setTimestamp();

            const controlRow = new ActionRowBuilder().addComponents(
                new ButtonBuilder().setCustomId('accept_partner').setLabel('✅ قبول الشراكة').setStyle(ButtonStyle.Success),
                new ButtonBuilder().setCustomId('close_ticket').setLabel('🔒 إغلاق التذكرة').setStyle(ButtonStyle.Danger)
            );

            await ticketChannel.send({ 
                content: `${member}`, 
                embeds: [applicationEmbed], 
                components: [controlRow] 
            });

            const linkRow = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setLabel('🚀 الانتقال إلى طلب الشراكة فوراً')
                    .setStyle(ButtonStyle.Link)
                    .setURL(`https://discord.com/channels/${guild.id}/${ticketChannel.id}`)
            );

            await interaction.editReply({ content: `✅ تم إرسال طلب الشراكة بنجاح وفتح روم خاص لمراجعته!`, components: [linkRow], ephemeral: true });

        } catch (error) {
            console.error('خطأ في طلب الشراكة:', error);
            await interaction.editReply({ content: '❌ حدث خطأ أثناء تقديم الطلب، يرجى المحاولة لاحقاً.', ephemeral: true });
        }
    }

    // =====================================================================
    // 🎛️ أزرار التحكم داخل تذكرة الشراكة
    // =====================================================================
    if (interaction.isButton()) {
        const { customId, channel } = interaction;

        if (customId === 'accept_partner') {
            await interaction.reply({ content: '🎉 **مبارك! تم قبول طلب الشراكة رسمياً. سيتم منحك الميزات ورتبة الشريك الآن.**' });
        } else if (customId === 'close_ticket') {
            await interaction.reply({ content: '🔒 سيتم إغلاق وحذف هذه التذكرة خلال 5 ثوانٍ...' });
            setTimeout(async () => {
                await channel.delete().catch(() => {});
            }, 5000);
        }
    }
});

client.login(process.env.DISCORD_TOKEN);