require('dotenv').config();
const { Telegraf, Scenes, session } = require('telegraf');
const LocalSession = require('telegraf-session-local');

// Импорт сцен
const startScene = require('./src/scenes/start');
const questionnaireScenes = require('./src/scenes/questionnaire');
const resultsScene = require('./src/scenes/results');

// Импорт утилит
const { createMainKeyboard, createNavigationKeyboard } = require('./src/utils/keyboards');
const { evaluateQuestionnaire } = require('./src/utils/evaluation');

// Создание бота
const bot = new Telegraf(process.env.BOT_TOKEN);

// Настройка сессий
const localSession = new LocalSession({ database: 'sessions.json' });

// Создание Stage для управления сценами
const stage = new Scenes.Stage([
    startScene,
    ...questionnaireScenes,
    resultsScene
]);

// Middleware
bot.use(localSession.middleware());
bot.use(stage.middleware());

// Команда /start
bot.start((ctx) => {
    console.log(`Новый пользователь: ${ctx.from.first_name} (${ctx.from.id})`);
    
    ctx.reply(
        `👋 Добро пожаловать в бот для оценки необходимости реабилитационных мероприятий!\n\n` +
        `📋 Этот опросник поможет определить, нужны ли вам реабилитационные мероприятия на основе вашего текущего состояния здоровья.\n\n` +
        `⚠️ <b>Важно:</b> Результаты носят рекомендательный характер и не заменяют консультацию врача.\n\n` +
        `Нажмите "Начать опрос", чтобы приступить к вопросам.`,
        {
            parse_mode: 'HTML',
            reply_markup: createMainKeyboard()
        }
    );
});

// Обработка кнопки "Начать опрос"
bot.action('start_questionnaire', (ctx) => {
    ctx.scene.enter('questionnaire_start');
});

// Обработка кнопки "О боте"
bot.action('about', (ctx) => {
    ctx.editMessageText(
        `ℹ️ <b>О боте</b>\n\n` +
        `Этот бот проводит медицинский опросник для оценки необходимости применения реабилитационных мероприятий.\n\n` +
        `<b>Опросник включает 10 основных разделов:</b>\n` +
        `• Заболевания легких\n` +
        `• Физическая активность\n` +
        `• Одышка\n` +
        `• Кашель\n` +
        `• Усталость\n` +
        `• Изменение веса\n` +
        `• Психологическое состояние\n` +
        `• Самооценка здоровья\n` +
        `• Физические ограничения\n\n` +
        `<b>Результат:</b> персональные рекомендации по необходимости реабилитации.\n\n` +
        `⚠️ Результаты не заменяют профессиональную медицинскую консультацию.`,
        {
            parse_mode: 'HTML',
            reply_markup: {
                inline_keyboard: [
                    [{ text: '🔙 Назад', callback_data: 'back_to_main' }]
                ]
            }
        }
    );
});

// Возврат к главному меню
bot.action('back_to_main', (ctx) => {
    ctx.editMessageText(
        `👋 Добро пожаловать в бот для оценки необходимости реабилитационных мероприятий!\n\n` +
        `📋 Этот опросник поможет определить, нужны ли вам реабилитационные мероприятия на основе вашего текущего состояния здоровья.\n\n` +
        `⚠️ <b>Важно:</b> Результаты носят рекомендательный характер и не заменяют консультацию врача.\n\n` +
        `Нажмите "Начать опрос", чтобы приступить к вопросам.`,
        {
            parse_mode: 'HTML',
            reply_markup: createMainKeyboard()
        }
    );
});

// Команда помощи
bot.help((ctx) => {
    ctx.reply(
        `🆘 <b>Справка</b>\n\n` +
        `<b>Команды:</b>\n` +
        `/start - Главное меню\n` +
        `/help - Справка\n` +
        `/restart - Перезапустить опрос\n\n` +
        `<b>Как пользоваться:</b>\n` +
        `1. Нажмите "Начать опрос"\n` +
        `2. Отвечайте на вопросы последовательно\n` +
        `3. Используйте кнопки для навигации\n` +
        `4. Получите результаты в конце\n\n` +
        `❓ Если возникли проблемы, используйте /restart`,
        { parse_mode: 'HTML' }
    );
});

// Перезапуск опроса
bot.command('restart', (ctx) => {
    // Очистка данных сессии
    ctx.session = {};
    ctx.scene.leave();
    
    ctx.reply(
        '🔄 Опрос сброшен. Вы можете начать заново.',
        {
            reply_markup: createMainKeyboard()
        }
    );
});

// Обработка неизвестных команд
bot.on('text', (ctx) => {
    if (!ctx.scene.current) {
        ctx.reply(
            '❓ Не понимаю эту команду. Используйте кнопки меню или /help для справки.',
            {
                reply_markup: createMainKeyboard()
            }
        );
    }
});

// Обработка ошибок
bot.catch((err, ctx) => {
    console.error('Ошибка бота:', err);
    ctx.reply('😔 Произошла ошибка. Попробуйте /restart для перезапуска.');
});

// Запуск бота
const startBot = async () => {
    try {
        console.log('🚀 Запуск Telegram бота...');
        
        // Установка команд бота
        await bot.telegram.setMyCommands([
            { command: 'start', description: 'Главное меню' },
            { command: 'help', description: 'Справка' },
            { command: 'restart', description: 'Перезапустить опрос' }
        ]);
        
        await bot.launch();
        console.log('✅ Бот успешно запущен!');
        console.log(`🤖 Имя бота: @${bot.botInfo.username}`);
        
    } catch (error) {
        console.error('❌ Ошибка при запуске бота:', error);
        process.exit(1);
    }
};

// Graceful shutdown
process.once('SIGINT', () => {
    console.log('\n⏹️ Получен сигнал SIGINT. Корректное завершение работы...');
    bot.stop('SIGINT');
    process.exit(0);
});

process.once('SIGTERM', () => {
    console.log('\n⏹️ Получен сигнал SIGTERM. Корректное завершение работы...');
    bot.stop('SIGTERM');
    process.exit(0);
});

// Запуск
startBot();

module.exports = bot;
