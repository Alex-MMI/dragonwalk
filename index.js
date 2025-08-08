require('dotenv').config(); // Подключаем .env
const { Telegraf } = require('telegraf'); // Подключаем Telegraf

// Создаём бота, передавая токен из .env
const bot = new Telegraf(process.env.BOT_TOKEN);

// Обработка команды /start
bot.start((ctx) => {
  ctx.reply(`Привет, ${ctx.from.first_name || 'друг'}! 🐉 Добро пожаловать в DragonWalk!`);
});

// Запускаем бота
bot.launch()
  .then(() => console.log('✅ Бот запущен'))
  .catch(console.error);

// Красиво останавливаем бота при завершении программы
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
