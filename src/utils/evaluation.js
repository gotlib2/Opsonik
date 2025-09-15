// Функция оценки опросника - строго по ТЗ
function evaluateQuestionnaire(answers) {
    let score = 0;

    // 1. Заболевание легких
    if (answers.lungDisease === 'yes') {
        score += 2;
    }

    // 2. Проблемы с физической активностью
    if (answers.physicalActivity === 'yes') {
        score += 2;
        if (answers.slowStep === 'yes') score += 1;
        if (answers.workLimitation === 'yes') score += 2;
        if (answers.workDifficulties === 'yes') score += 2;
    }

    // 3. Одышка
    if (answers.shortness === 'yes') {
        score += 3;
        
        if (answers.shortnessStairs) {
            switch(answers.shortnessStairs) {
                case '1floor': score += 3; break;
                case '2floor': score += 2; break;
                case '3floor': score += 1; break;
            }
        }
        
        if (answers.shortnessWalking) {
            switch(answers.shortnessWalking) {
                case '100m': score += 3; break;
                case '200m': score += 2; break;
                case '1km': score += 1; break;
            }
        }
        
        if (answers.shortnessImpact) {
            score += answers.shortnessImpact.length;
        }
        
        if (answers.walkingDyspnea) {
            switch(answers.walkingDyspnea) {
                case 'running': score += 1; break;
                case 'fast_walk': score += 2; break;
                case 'slow_walk': score += 3; break;
                case 'normal_walk': score += 4; break;
                case 'stay_home': score += 5; break;
            }
        }
    }

    // 4. Кашель
    if (answers.cough === 'yes') {
        score += 1;
        if (answers.coughWhen && answers.coughWhen.includes('sleep')) {
            score += 2;
            if (answers.sleepDisruption === 'yes') score += 1;
        }
        if (answers.coughWhen) score += answers.coughWhen.length * 0.5;
    }

    // 5. Усталость
    if (answers.fatigue === 'yes') {
        score += 2;
    }

    // 6. Снижение веса
    if (answers.weightNow && answers.weightBefore) {
        const currentWeight = parseFloat(answers.weightNow);
        const previousWeight = parseFloat(answers.weightBefore);
        
        if (currentWeight && previousWeight && previousWeight > 0) {
            const weightLossPercent = ((previousWeight - currentWeight) / previousWeight) * 100;
            if (weightLossPercent > 10) score += 4;
            else if (weightLossPercent > 5) score += 2;
        }
    }

    // 7. Уверенность в контроле состояния
    if (answers.confidence === 'no') {
        score += 2;
    }

    // 8. Тревожность
    if (answers.anxiety === 'yes') {
        score += 2;
    }

    // 9. Самооценка здоровья
    if (answers.healthAssessment) {
        switch(answers.healthAssessment) {
            case 'bad': score += 4; break;
            case 'normal': score += 2; break;
            case 'good': score += 1; break;
            case 'excellent': break;
        }
    }

    // 10. Ограничения в физических действиях
    if (answers.physicalLimitations && answers.physicalLimitations.length > 0) {
        score += answers.physicalLimitations.length;
        
        if (answers.activityDifficulties === 'less_time') score += 1;
        else if (answers.activityDifficulties === 'less_amount') score += 2;
        else if (answers.activityDifficulties === 'extra_effort') score += 3;
    }

    // Определение необходимости реабилитации
    let result;
    if (score >= 20) {
        result = 'Высокая необходимость в реабилитационных мероприятиях';
    } else if (score >= 10) {
        result = 'Умеренная необходимость в реабилитационных мероприятиях';
    } else if (score >= 5) {
        result = 'Профилактические реабилитационные мероприятия';
    } else {
        result = 'Низкая необходимость в реабилитационных мероприятиях';
    }

    return {
        score: score,
        result: result
    };
}

// Простое форматирование результатов
function formatResults(result, userInfo = {}) {
    const date = new Date().toLocaleDateString('ru-RU');
    
    let message = `📊 <b>Результат опросника</b>\n\n`;
    
    if (userInfo.first_name) {
        message += `👤 ${userInfo.first_name}\n`;
    }
    
    message += `📅 ${date}\n\n`;
    message += `📊 <b>Баллы:</b> ${result.score}\n`;
    message += `📋 <b>Результат:</b> ${result.result}\n\n`;
    message += `⚠️ <i>Результат носит рекомендательный характер.</i>`;
    
    return message;
}

module.exports = {
    evaluateQuestionnaire,
    formatResults
};
