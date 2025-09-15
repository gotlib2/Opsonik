require('dotenv').config();
const { Telegraf, Scenes } = require('telegraf');
const LocalSession = require('telegraf-session-local');

// Создание бота
const bot = new Telegraf(process.env.BOT_TOKEN);

// Настройка сессий
const localSession = new LocalSession({ database: 'sessions.json' });
bot.use(localSession.middleware());

// Простая стартовая команда
bot.start((ctx) => {
    console.log(`Новый пользователь: ${ctx.from.first_name} (${ctx.from.id})`);
    
    ctx.reply(
        '🎉 Тест успешен! Бот работает.\n\n' +
        'Это упрощенная версия для проверки подключения.\n\n' +
        'Попробуйте команды:\n' +
        '/help - справка\n' +
        '/test - тестовое сообщение',
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🧪 Тест кнопки', callback_data: 'test_button' }],
                    [{ text: '📋 О боте', callback_data: 'about' }]
                ]
            }
        }
    );
});

// Тестовая команда
bot.command('test', (ctx) => {
    ctx.reply('✅ Команды работают! Бот готов к использованию.');
});

// Справка
bot.help((ctx) => {
    ctx.reply(
        '🆘 Справка по тестовому боту\n\n' +
        '/start - Начать\n' +
        '/test - Тест\n' +
        '/help - Справка'
    );
});

// Обработка кнопок
bot.action('test_button', (ctx) => {
    ctx.editMessageText(
        '✅ Inline кнопки работают!\n\n' +
        'Все системы готовы к работе.',
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🔙 Назад', callback_data: 'back_to_start' }]
                ]
            }
        }
    );
    ctx.answerCbQuery('Кнопка нажата!');
});

bot.action('about', (ctx) => {
    ctx.editMessageText(
        'ℹ️ Тестовый бот для проверки работы\n\n' +
        'Версия: 1.0.0\n' +
        'Фреймворк: Telegraf 4.16.3\n' +
        'Статус: ✅ Работает',
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🔙 Назад', callback_data: 'back_to_start' }]
                ]
            }
        }
    );
    ctx.answerCbQuery();
});

bot.action('back_to_start', (ctx) => {
    ctx.editMessageText(
        '🎉 Тест успешен! Бот работает.\n\n' +
        'Это упрощенная версия для проверки подключения.\n\n' +
        'Попробуйте команды:\n' +
        '/help - справка\n' +
        '/test - тестовое сообщение',
        {
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🧪 Тест кнопки', callback_data: 'test_button' }],
                    [{ text: '📋 О боте', callback_data: 'about' }]
                ]
            }
        }
    );
    ctx.answerCbQuery();
});

// Обработка текстовых сообщений
bot.on('text', (ctx) => {
    const text = ctx.message.text.toLowerCase();
    
    if (text.includes('привет')) {
        ctx.reply('👋 Привет! Используй /start для начала работы.');
    } else if (text.includes('тест')) {
        ctx.reply('🧪 Тестирование... Все работает!');
    } else {
        ctx.reply('📝 Получил сообщение: "' + ctx.message.text + '"\n\nИспользуй /help для справки.');
    }
});

// Обработка ошибок
bot.catch((err, ctx) => {
    console.error('Ошибка:', err);
    ctx.reply('😔 Произошла ошибка. Попробуйте /start');
});

// Запуск
console.log('🚀 Запуск тестового бота...');

bot.launch().then(() => {
    console.log('✅ Тестовый бот запущен успешно!');
    console.log('📱 Найдите своего бота в Telegram и отправьте /start');
}).catch(err => {
    console.error('❌ Ошибка запуска:', err);
});

// Graceful shutdown
process.once('SIGINT', () => {
    console.log('\n👋 Завершение работы...');
    bot.stop('SIGINT');
    process.exit(0);
});

process.once('SIGTERM', () => {
    console.log('\n👋 Завершение работы...');
    bot.stop('SIGTERM');  
    process.exit(0);
});
