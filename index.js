require('dotenv').config();
const { Client, GatewayIntentBits, Partials, Events } = require('discord.js');

// === CONFIG ===
const LINK = process.env.MORTRP_LINK || 'https://tonlienici.fr';
const TOKEN = process.env.DISCORD_TOKEN;

if (!TOKEN) {
    console.error('❌ DISCORD_TOKEN manquant. Ajoute la variable d’environnement DISCORD_TOKEN.');
    process.exit(1);
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ],
    partials: [Partials.Channel]
});

client.once(Events.ClientReady, (c) => {
    console.log(`✅ Connecté en tant que ${c.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {
    try {
        if (!message || !message.content) return;
        if (message.author?.bot) return;
        // Option: ignorer les MP
        if (message.channel?.type === 1) return; // DMChannel in v14 has type 1

        if (message.content.toLowerCase().trim() === '!mortrp') {
            await message.reply(`Voici le lien demandé : ${LINK}`);
        }
    } catch (err) {
        console.error('Erreur de traitement du message :', err);
    }
});

client.login(TOKEN);
