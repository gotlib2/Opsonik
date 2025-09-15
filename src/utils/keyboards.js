// Главная клавиатура
const createMainKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '📋 Начать опрос', callback_data: 'start_questionnaire' }],
            [{ text: 'ℹ️ О боте', callback_data: 'about' }]
        ]
    };
};

// Клавиатура да/нет
const createYesNoKeyboard = (yesCallback, noCallback) => {
    return {
        inline_keyboard: [
            [
                { text: '✅ Да', callback_data: yesCallback },
                { text: '❌ Нет', callback_data: noCallback }
            ]
        ]
    };
};

// Клавиатура с множественным выбором
const createMultipleChoiceKeyboard = (options) => {
    const keyboard = [];
    
    for (let i = 0; i < options.length; i += 2) {
        const row = [{ text: options[i].text, callback_data: options[i].callback }];
        if (options[i + 1]) {
            row.push({ text: options[i + 1].text, callback_data: options[i + 1].callback });
        }
        keyboard.push(row);
    }
    
    return {
        inline_keyboard: keyboard
    };
};

// Клавиатура с чекбоксами (для множественного выбора)
const createCheckboxKeyboard = (options, selectedOptions = []) => {
    const keyboard = [];
    
    options.forEach(option => {
        const isSelected = selectedOptions.includes(option.value);
        const text = isSelected ? `☑️ ${option.text}` : `⬜ ${option.text}`;
        keyboard.push([{ text, callback_data: `toggle_${option.value}` }]);
    });
    
    // Добавляем кнопку "Далее" если есть выбранные опции
    if (selectedOptions.length > 0) {
        keyboard.push([{ text: '➡️ Далее', callback_data: 'next' }]);
    }
    
    return {
        inline_keyboard: keyboard
    };
};

// Клавиатура навигации
const createNavigationKeyboard = (showBack = true, showNext = true, showSkip = false) => {
    const keyboard = [];
    const row = [];
    
    if (showBack) {
        row.push({ text: '⬅️ Назад', callback_data: 'back' });
    }
    
    if (showSkip) {
        row.push({ text: '⏭️ Пропустить', callback_data: 'skip' });
    }
    
    if (showNext) {
        row.push({ text: '➡️ Далее', callback_data: 'next' });
    }
    
    if (row.length > 0) {
        keyboard.push(row);
    }
    
    // Кнопка завершения опроса
    keyboard.push([{ text: '🏁 Завершить опрос', callback_data: 'finish' }]);
    
    return {
        inline_keyboard: keyboard
    };
};

// Клавиатура для оценки здоровья
const createHealthAssessmentKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '😄 Отлично', callback_data: 'health_excellent' }],
            [{ text: '🙂 Хорошо', callback_data: 'health_good' }],
            [{ text: '😐 Нормально', callback_data: 'health_normal' }],
            [{ text: '😞 Плохо', callback_data: 'health_bad' }]
        ]
    };
};

// Клавиатура для одышки при подъеме
const createDyspneaStairsKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '1️⃣ 1-й этаж', callback_data: 'stairs_1floor' }],
            [{ text: '2️⃣ 2-й этаж', callback_data: 'stairs_2floor' }],
            [{ text: '3️⃣ 3-й этаж', callback_data: 'stairs_3floor' }]
        ]
    };
};

// Клавиатура для одышки при ходьбе
const createDyspneaWalkingKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '💯 100 метров', callback_data: 'walk_100m' }],
            [{ text: '2️⃣ 200 метров', callback_data: 'walk_200m' }],
            [{ text: '🏃 1 километр', callback_data: 'walk_1km' }]
        ]
    };
};

// Клавиатура для степени одышки при ходьбе
const createWalkingDyspneaKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '🏃‍♂️ Только когда бегу', callback_data: 'dyspnea_running' }],
            [{ text: '🚶‍♂️ При быстрой ходьбе/подъеме', callback_data: 'dyspnea_fast_walk' }],
            [{ text: '🐌 Хожу медленнее других', callback_data: 'dyspnea_slow_walk' }],
            [{ text: '😰 При обычной ходьбе', callback_data: 'dyspnea_normal_walk' }],
            [{ text: '🏠 Не выхожу из дома', callback_data: 'dyspnea_stay_home' }]
        ]
    };
};

// Клавиатура для времени кашля
const createCoughTimeKeyboard = (selectedOptions = []) => {
    const options = [
        { text: 'Во время сна', value: 'sleep' },
        { text: 'При физической нагрузке', value: 'exercise' },
        { text: 'В покое', value: 'rest' },
        { text: 'При повседневной работе', value: 'daily' }
    ];
    
    return createCheckboxKeyboard(options, selectedOptions);
};

// Клавиатура для влияния одышки
const createDyspneaImpactKeyboard = (selectedOptions = []) => {
    const options = [
        { text: 'Работа по дому и саду', value: 'housework' },
        { text: 'Ходьба на работу', value: 'walk_to_work' },
        { text: 'Работа', value: 'work' },
        { text: 'Одевание', value: 'dressing' }
    ];
    
    return createCheckboxKeyboard(options, selectedOptions);
};

// Клавиатура для физических ограничений
const createPhysicalLimitationsKeyboard = (selectedOptions = []) => {
    const options = [
        { text: 'Бег', value: 'running' },
        { text: 'Поднятие тяжестей', value: 'lifting' },
        { text: 'Передвинуть стол', value: 'move_table' },
        { text: 'Пропылесосить', value: 'vacuum' },
        { text: 'Перенести книги', value: 'carry_books' }
    ];
    
    return createCheckboxKeyboard(options, selectedOptions);
};

// Клавиатура для трудностей активности
const createActivityDifficultiesKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '⏰ Меньше времени', callback_data: 'difficulty_less_time' }],
            [{ text: '📉 Выполнил меньше', callback_data: 'difficulty_less_amount' }],
            [{ text: '💪 Дополнительные усилия', callback_data: 'difficulty_extra_effort' }]
        ]
    };
};


// Утилита для создания клавиатуры с числовым вводом (для веса)
const createWeightInputKeyboard = () => {
    return {
        inline_keyboard: [
            [{ text: '⏭️ Пропустить', callback_data: 'skip_weight' }],
            [{ text: '📝 Ввести вручную', callback_data: 'manual_weight_input' }]
        ]
    };
};

module.exports = {
    createMainKeyboard,
    createYesNoKeyboard,
    createMultipleChoiceKeyboard,
    createCheckboxKeyboard,
    createNavigationKeyboard,
    createHealthAssessmentKeyboard,
    createDyspneaStairsKeyboard,
    createDyspneaWalkingKeyboard,
    createWalkingDyspneaKeyboard,
    createCoughTimeKeyboard,
    createDyspneaImpactKeyboard,
    createPhysicalLimitationsKeyboard,
    createActivityDifficultiesKeyboard,
    createWeightInputKeyboard
};
