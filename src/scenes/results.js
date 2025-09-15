const { Scenes } = require('telegraf');
const { createMainKeyboard } = require('../utils/keyboards');
const { evaluateQuestionnaire, formatResults } = require('../utils/evaluation');

const resultsScene = new Scenes.BaseScene('results');

resultsScene.enter((ctx) => {
    // Проверяем наличие ответов
    if (!ctx.session.answers || Object.keys(ctx.session.answers).length === 0) {
        ctx.reply(
            '❌ Нет данных для анализа. Пожалуйста, пройдите опрос заново.',
            {
                reply_markup: createMainKeyboard()
            }
        );
        ctx.scene.leave();
        return;
    }

    // Вычисляем результаты
    const result = evaluateQuestionnaire(ctx.session.answers);
    ctx.session.lastResult = result;

    // Отправляем результаты
    ctx.reply(
        formatResults(result, ctx.from),
        {
            parse_mode: 'HTML',
            reply_markup: createMainKeyboard()
        }
    );

    // Логируем завершение опроса
    console.log(`Пользователь ${ctx.from.first_name} (${ctx.from.id}) завершил опрос. Балл: ${result.score}, Уровень: ${result.description}`);
    
    // Покидаем сцену и возвращаемся к главному меню
    ctx.scene.leave();
});


module.exports = resultsScene;
