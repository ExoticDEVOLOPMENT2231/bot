const { 
  Client, 
  GatewayIntentBits, 
  ActivityType,
  REST,
  Routes,
  SlashCommandBuilder
} = require('discord.js');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  client.user.setPresence({
    activities: [{
      name: 'Watching https://jaysmods.mysellauth.com/',
      type: ActivityType.Watching
    }],
    status: 'online'
  });
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === '.') {
    await interaction.reply('.');
  }

  if (interaction.commandName === 'status') {
    const text = interaction.options.getString('text');

    client.user.setPresence({
      activities: [{
        name: text,
        type: ActivityType.Playing
      }],
      status: 'online'
    });

    await interaction.reply(`✅ Status changed to: ${text}`);
  }
});

async function registerCommands() {
  const commands = [
    new SlashCommandBuilder()
      .setName('paypal')
      .setDescription('jayy66451@hotmail.com'),

    new SlashCommandBuilder()
      .setName('status')
      .setDescription('Change bot status')
      .addStringOption(option =>
        option.setName('text')
          .setDescription('Status text')
          .setRequired(true))
  ].map(command => command.toJSON());

  const rest = new REST({ version: '10' }).setToken(TOKEN);

  try {
    console.log('Registering slash commands...');
    await rest.put(
      Routes.applicationCommands(CLIENT_ID),
      { body: commands }
    );
    console.log('Slash commands registered.');
  } catch (error) {
    console.error(error);
  }
}

registerCommands();
client.login(TOKEN);
