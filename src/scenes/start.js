const { Scenes } = require('telegraf');

// Простая стартовая сцена (в основном логика обрабатывается в bot.js)
const startScene = new Scenes.BaseScene('start');

startScene.enter((ctx) => {
    // Логика обрабатывается в основном файле bot.js
    ctx.scene.leave();
});

module.exports = startScene;
