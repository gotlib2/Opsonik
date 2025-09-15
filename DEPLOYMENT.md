# 🚀 Развертывание бота на хостинге

## Быстрый старт с Railway (РЕКОМЕНДУЕТСЯ)

### 1. Подготовка кода
```bash
# Убедитесь, что проект готов к работе
npm test  # или просто проверьте, что бот работает локально
```

### 2. GitHub
- Создайте репозиторий на GitHub
- Загрузите туда весь код проекта

### 3. Railway
1. Откройте [railway.app](https://railway.app)
2. Войдите через GitHub
3. Нажмите "New Project" → "Deploy from GitHub repo"
4. Выберите ваш репозиторий
5. Railway автоматически определит, что это Node.js проект

### 4. Настройка переменных окружения
В Railway проекте:
- Откройте вкладку "Variables"
- Добавьте переменную:
  - `BOT_TOKEN` = `ваш_токен_от_BotFather`

### 5. Развертывание
- Railway автоматически развернет проект
- Бот будет работать 24/7

### 💰 Стоимость
- **500 часов бесплатно** каждый месяц
- Для простого бота этого более чем достаточно

---

## Альтернатива: Render.com

1. Зарегистрируйтесь на [render.com](https://render.com)
2. Создайте "New Web Service"
3. Подключите GitHub репозиторий
4. Настройки:
   - **Build Command**: `npm install`
   - **Start Command**: `node bot.js`
5. В Environment Variables добавьте:
   - `BOT_TOKEN` = ваш токен

**Минус**: Бесплатный план "засыпает" при неактивности

---

## Для продвинутых: VPS

### Рекомендуемые провайдеры:
- **Contabo**: €4/месяц
- **Hetzner**: €4/месяц  
- **DigitalOcean**: $5/месяц

### Быстрая установка на Ubuntu:
```bash
# Обновляем систему
sudo apt update && sudo apt upgrade -y

# Устанавливаем Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Устанавливаем PM2
sudo npm install -g pm2

# Клонируем проект
git clone ваш-репозиторий
cd rehabilitation-questionnaire

# Устанавливаем зависимости
npm install

# Создаем .env файл
nano .env
# BOT_TOKEN=ваш_токен_здесь

# Создаем папку для логов
mkdir logs

# Запускаем через PM2
pm2 start ecosystem.config.js --env production

# Настраиваем автозапуск
pm2 startup
pm2 save

# Проверяем статус
pm2 status
```

---

## 📊 Мониторинг

### Railway
- Встроенные логи в веб-интерфейсе
- Метрики использования ресурсов

### PM2 на VPS
```bash
pm2 status          # Статус процессов
pm2 logs            # Просмотр логов  
pm2 monit           # Мониторинг в реальном времени
pm2 restart all     # Перезапуск
```

---

## 🔧 Обновление бота

### Railway/Render
Просто обновите код в GitHub - автоматически развернется

### VPS с PM2
```bash
git pull
npm install
pm2 restart rehabilitation-bot
```

---

## ❓ Проблемы?

1. **Бот не отвечает**: Проверьте токен в переменных окружения
2. **Ошибки в коде**: Проверьте логи на платформе
3. **Превышен лимит**: Рассмотрите переход на VPS

Рекомендую начать с **Railway** - проще всего настроить!
