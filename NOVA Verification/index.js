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
    console.log(`✅ تم تسجيل الدخول بنجاح كـ ${client.user.tag}`);
});

client.on('messageCreate', async message => {
    if (message.author.bot) return;

    if (message.content === '!rules') {
        const embed = new EmbedBuilder()
            .setTitle('🪐✨ NOVA SPACE — RULES ✨🪐')
            .setDescription(
                '🎮 **أهلاً بكم في مجتمع NOVA SPACE للألعاب!**\n' +
                '> لضمان أفضل تجربة لعب واستمتاع للجميع، يرجى الالتزام بالقواعد والإرشادات التالية:\n\n' +
                '🎮 **Welcome to the NOVA SPACE Gaming Community!**\n' +
                '> To ensure a safe, fun, and competitive environment for everyone, please adhere to the following rules:'
            )
            .setColor(0x00F0FF)
            .setImage('https://cdn.discordapp.com/attachments/1561406805354217482/1562208955902460035/Nova_Space_Rules_Banner.png?ex=6ad927f7&is=6ad7d677&hm=6e1be65fed4cfd04879432ace4eb0f4e9c07cf3b433997a72917ebf2aa567dd7')
            .addFields(
                { 
                    name: '🌐 1. القوانين العامة:', 
                    value: 
                        '- **الاحترام المتبادل:** يُمنع الشتم، السب، والتنمر بجميع أشكاله.\n' +
                        '- **منع الإزعاج (Spam):** يمنع تكرار الرسائل، أو إرسال روابط عشوائية وإعلانات لسيرفرات أخرى.\n' +
                        '- **الأمان والخصوصية:** يُمنع بيع، شراء، أو تداول الحسابات، أو طلب معلومات شخصية من الأعضاء.' 
                },
                { 
                    name: '🎯 2. قوانين الألعاب الخاصة بالسيرفر:', 
                    value: 
                        '🔥 **فري فاير (Free Fire):**\n' +
                        '- يُمنع منعاً باتاً استخدام أي نوع من السكربتات، الهكر، أو الملفات المعدلة في السيرفر الخاص.\n' +
                        '- الالتزام بروم البطولات والروم المخصص والتعليمات الصادرة من منظمي الروم.\n\n' +
                        '⛏️ **ماينكرافت (Minecraft):**\n' +
                        '- يُمنع التخريب (Griefing) أو سرقة أغراض وممتلكات اللاعبين في السيرفر.\n' +
                        '- يمنع استخدام مودات الغش (X-Ray / Hack Clients).\n\n' +
                        '⚽ **بيس موبايل (eFootball / PES):**\n' +
                        '- احترام نتائج المباريات والتحديات وعدم الانسحاب التعمدي أثناء البطولات.' 
                },
                { 
                    name: '🎙️ 3. القنوات الصوتية (Voice Rooms):', 
                    value: 
                        '- تجنب تشغيل أصوات مزعجة أو استخدام برامج تغيير الصوت المزعجة.\n' +
                        '- استخدم ميزة الكتم (Mute) في حال وجود ضوضاء بجانبك.\n\n' +
                        '⚠️ **ملاحظة:** فتح التذاكر (**Tickets**) متاح في روم الدعم الفني لحل أي مشكلة أو الإبلاغ عن مخالفين.' 
                },
                { 
                    name: '🌐 1. General Rules:', 
                    value: 
                        '- **Mutual Respect:** Toxicity, harassment, hate speech, or insults are strictly prohibited.\n' +
                        '- **No Spam / Self-Promotion:** Do not spam messages, mass-tag members, or advertise other Discord servers/links without admin permission.\n' +
                        '- **Privacy & Safety:** Buying, selling, or trading game accounts is strictly forbidden. Never share personal information.' 
                },
                { 
                    name: '🎯 2. Game-Specific Rules:', 
                    value: 
                        '🔥 **Free Fire:**\n' +
                        '- Cheating, hacking, or using modified scripts/files in private rooms will result in an instant permaban.\n' +
                        '- Follow the instructions given by room hosts during server events and tournaments.\n\n' +
                        '⛏️ **Minecraft:**\n' +
                        '- Griefing, stealing, or destroying other players\' builds on the server is strictly forbidden.\n' +
                        '- Cheat clients and unfair mods (e.g., X-Ray, Fly, Killaura) are strictly banned.\n\n' +
                        '⚽ **eFootball (PES Mobile):**\n' +
                        '- Respect your opponents and match results. Deliberate rage-quitting during official server tournaments is penalized.' 
                },
                { 
                    name: '🎙️ 3. Voice Channels:', 
                    value: 
                        '- Avoid ear-rape, loud screaming, or using annoying voice changers.\n' +
                        '- Please use Mute or Push-to-Talk if you have background noise.\n\n' +
                        '⚠️ **Note:** Ignorance of the rules is not an excuse. Open a **Ticket** in the support channel if you need help or want to report a rule breaker.' 
                }
            )
            .setFooter({ text: 'NOVA SPACE — Gaming Universe 🪐' });

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('accept_rules')
                    .setLabel('الموافقة والتوثيق / Accept & Verify 🟢')
                    .setStyle(ButtonStyle.Success)
            );

        await message.channel.send({ embeds: [embed], components: [row] });
    }
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isButton()) return;

    if (interaction.customId === 'accept_rules') {
        const member = interaction.member;
        const roleName = 'Members';

        const role = interaction.guild.roles.cache.find(r => r.name === roleName);
        if (!role) {
            return interaction.reply({ content: '❌ لم يتم العثور على رتبة العضو (Member)! تأكد من اسم الرتبة في السيرفر.', ephemeral: true });
        }

        try {
            await member.roles.add(role);
            await interaction.reply({ content: '🎉 Welcome to NOVA SPACE! Verified successfully.\nتم توثيق حسابك بنجاح! مرحباً بك في مجتمع نوفا سبيس 🚀✨', ephemeral: true });
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: '❌ حدث خطأ، تأكد أن رتبة البوت أعلى من رتبة Member في إعدادات السيرفر.', ephemeral: true });
        }
    }
});

client.login(process.env.DISCORD_TOKEN);